"""Offline-Prüfung mit künstlichem Testsignal, ohne API, Musik oder Render."""
import base64
import contextlib
import io
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import narration
import sprachlauf as run

ROOT = Path(__file__).resolve().parents[1]


def write(path, data):
    path.write_text(json.dumps(data))


class Sprachlauf(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        old = Path.cwd()
        os.chdir(tmp.name)
        self.addCleanup(os.chdir, old)
        for f in (run.PROFILE, Path('config/formate.json'), Path('assets/brand/outro/folgt-redline.json')):
            f.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / f, f)
        self.ep = Path('episodes/999-test')
        self.d = self.ep / 'narration'
        self.d.mkdir(parents=True)
        for f in ('QUELLEN.md', 'DRAMATURGIE.md', 'scenes.json', 'media.json', 'cover.json',
                  'cover.png', 'caption.txt', 'MEDIEN.md', 'VEROEFFENTLICHUNG.md'):
            (self.ep / f).write_text('{}')
        write(self.ep / 'stil.json', dict(format='short'))
        self.rows = [dict(text='Eins', spoken='Eins', gap=.1), dict(text='Zwei', spoken='Zwei', gap=.2, snap=.5)]
        write(self.d / 'text.json', self.rows)
        mock = patch('urllib.request.build_opener')
        self.request = mock.start().return_value.open
        self.addCleanup(mock.stop)
        env = patch.dict(os.environ, ELEVENLABS_API_KEY='offline-test', GITHUB_ACTIONS='true')
        env.start()
        self.addCleanup(env.stop)

    def test_fixed_window_preserves_original_grid(self):
        normal = run.beatmap.build(beats=103, outro=6)
        window = run.beatmap.build(beats=103, outro=6, total_seconds=45)
        for field in ('bpm', 'musicOffset', 'frames', 'times', 'durationInFrames'):
            self.assertEqual(normal[field], window[field])
        self.assertEqual(window['totalFrames'], 2700)
        self.assertEqual(window['durationInFrames'], 2557)
        self.assertFalse(normal.get('fixedDuration'))
        for value in (43, 45.001, 46):
            with self.assertRaises(ValueError):
                run.beatmap.build(beats=103, outro=6, total_seconds=value)

    def simulate(self):
        mp3 = subprocess.check_output(['ffmpeg', '-v', 'error', '-f', 'lavfi', '-i',
            'sine=frequency=250:duration=1', '-af', "volume=0:enable='between(t,0.4,0.6)'",
            '-b:a', '128k', '-f', 'mp3', '-'])
        alignment = dict(characters=list('Eins\n\nZwei'),
                         character_start_times_seconds=[i/10 for i in range(10)],
                         character_end_times_seconds=[i/10 for i in range(1, 11)])
        self.request.return_value = io.BytesIO(json.dumps(dict(
            alignment=alignment, audio_base64=base64.b64encode(mp3).decode())).encode())
        run.generate(self.ep)
        self.request.assert_called_once()
        req = self.request.call_args.args[0]
        v = run.read(run.PROFILE)
        self.assertEqual(req.full_url, f"https://api.elevenlabs.io/v1/text-to-speech/{v['voice_id']}/with-timestamps?output_format={v['output_format']}")
        self.assertEqual(json.loads(req.data), dict(text='Eins\n\nZwei', model_id=v['model_id'],
                                                   seed=v['seed'], voice_settings=v['voice_settings']))
        for file in run.CACHE.iterdir():
            self.assertNotIn(b'offline-test', file.read_bytes())

    def test_runner_and_words(self):
        self.simulate()
        # Frischer Runner mit ausschließlich den archivierten Rohdateien.
        self.assertEqual(set(p.name for p in run.CACHE.iterdir()), {*run.RAW, run.MANIFEST})
        run.prepare(self.ep)
        sentences = run.read(self.d / 'narration.json')['sentences']
        self.assertLess(sentences[0]['b'], sentences[1]['a'])
        self.assertEqual(sentences[1]['snap'], .5)
        shutil.rmtree(run.CACHE)
        run.prepare(self.ep)
        # Original-Wortberechnung bis unmittelbar vor dem Mischen ausführen.
        write(self.ep / 'beatmap.json', run.beatmap.build(beats=6))
        with patch.object(narration, 'wav', side_effect=StopIteration), self.assertRaises(StopIteration):
            narration.main(self.ep)
        w = run.read(self.ep / 'words.json')['words']
        self.assertEqual([x['w'] for x in w], ['Eins', 'Zwei'])
        self.assertEqual(w[0]['t'], .1)
        half_beat = 30 / run.beatmap.BPM
        expected = round((w[0]['e'] + self.rows[1]['gap']) / half_beat) * half_beat
        self.assertAlmostEqual(w[1]['t'], expected, delta=.001)
        self.request.assert_called_once()

    def test_cache_identity(self):
        key = run.plan(self.ep)[0]
        for f in ('scenes.json', 'cover.png', 'caption.txt'):
            (self.ep / f).write_text('Änderung')
        self.rows[0].update(text='1', gap=.3)
        write(self.d / 'text.json', self.rows)
        self.assertEqual(key, run.plan(self.ep)[0])
        v = run.read(run.PROFILE)
        write(run.PROFILE, dict(v, seed=v['seed'] + 1))
        self.assertNotEqual(key, run.plan(self.ep)[0])
        write(run.PROFILE, v)
        self.rows[0].update(spoken='Andere')
        write(self.d / 'text.json', self.rows)
        self.assertNotEqual(key, run.plan(self.ep)[0])
        self.request.assert_not_called()

    def test_verified_take_and_changed_inputs(self):
        self.simulate()
        run.prepare(self.ep)
        shutil.rmtree(run.CACHE)
        path = self.d / 'narration.json'
        old = run.read(path)
        old['mix'] = {'voice': -15}
        write(path, old)
        self.rows[0].update(text='1', gap=.25)
        write(self.d / 'text.json', self.rows)
        run.prepare(self.ep)
        new = run.read(path)
        self.assertEqual(new['mix'], old['mix'])
        self.assertEqual(new['sentences'][0], dict(old['sentences'][0], text='1', gap=.25))
        with self.assertRaises(SystemExit):
            run.generate(self.ep)
        v = run.read(run.PROFILE)
        write(run.PROFILE, dict(v, seed=v['seed'] + 1))
        with self.assertRaises(SystemExit):
            run.prepare(self.ep)
        write(run.PROFILE, v)
        self.rows[0]['spoken'] = 'Geändert'
        write(self.d / 'text.json', self.rows)
        with self.assertRaises(SystemExit):
            run.generate(self.ep)
        self.request.assert_called_once()

    def test_invalid_cache_and_incomplete_take(self):
        self.simulate()
        (run.CACHE / 'alignment.json').write_text('{}')
        with self.assertRaises(SystemExit):
            run.prepare(self.ep)
        (self.d / 'take.mp3').touch()
        with self.assertRaises(SystemExit):
            run.generate(self.ep)
        self.request.assert_called_once()

    def test_no_implicit_charge(self):
        with self.assertRaises(SystemExit):
            run.prepare(self.ep)
        with patch.dict(os.environ, ELEVENLABS_API_KEY=''), self.assertRaises(SystemExit):
            run.generate(self.ep)
        self.request.assert_not_called()

    def test_sanitized_error(self):
        self.request.side_effect = ValueError('offline-test')
        capture = io.StringIO()
        with contextlib.redirect_stdout(capture), contextlib.redirect_stderr(capture), self.assertRaises(SystemExit) as exc:
            run.generate(self.ep)
        self.assertNotIn('offline-test', capture.getvalue() + str(exc.exception))
        self.assertFalse(list(run.CACHE.iterdir()))

    def test_formats(self):
        for fmt, seconds in [('short', 30), ('story', 45), ('doku', 60)]:
            p = self.ep / 'beatmap.json'
            p.unlink(missing_ok=True)
            write(self.ep / 'stil.json', dict(format=fmt))
            run.ensure_beats(self.ep)
            b = run.read(p)
            self.assertAlmostEqual(b['duration'], seconds, delta=.5)
            self.assertEqual(b['outroBeats'], 6)
            self.assertEqual(b['totalFrames'], b['frames'][b['beats'] + 6])

    def test_reference_read_only(self):
        for ep in sorted((ROOT / 'episodes').iterdir()):
            if (ep / 'narration/take.mp3').exists():
                self.assertIsNone(run.plan(ep)[0], ep)
        self.request.assert_not_called()


if __name__ == '__main__':
    unittest.main()
