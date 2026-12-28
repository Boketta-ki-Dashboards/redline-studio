"""Actions: Bestand prüfen, ggf. Take sichern, dann Satzgrenzen für den Ton-Schritt vorbereiten."""
import hashlib
import json
import math
import os
from pathlib import Path
import shutil
import subprocess
import sys

import beatmap
import saetze
import voice

PROFILE = Path('voices/erzaehler-doku.json')
CACHE = Path('out/stimme')
RAW = ('take.mp3', 'alignment.json')
MANIFEST = 'take-info.json'
# Profil der geprüften Altaufnahmen ohne Manifest (Produktionsstand b868e74).
LEGACY = '0fcbd421d97ee21cf1a47bf9deeb6947fd1593c720374f4d32cdf9c833d6ca46'


def read(path):
    return json.loads(path.read_text())


def digest(data):
    return hashlib.sha256(json.dumps(data, sort_keys=True).encode()).hexdigest()


def profile_id(v):
    fields = ('voice_id', 'model_id', 'voice_settings', 'seed', 'output_format', 'sprache', 'tempo')
    return digest({k: v[k] for k in fields})


def manifest(folder, key):
    return dict(key=key, files={f: hashlib.sha256((folder / f).read_bytes()).hexdigest() for f in RAW})


def check_take(folder, text, key, legacy=False):
    if not legacy and read(folder / MANIFEST) != manifest(folder, key):
        raise SystemExit('Take, Zeitmarken oder Sprecherprofil abweichend. Bestand prüfen.')
    al = read(folder / 'alignment.json')
    chars = ''.join(al['characters'])
    st, en = al['character_start_times_seconds'], al['character_end_times_seconds']
    if (not chars or chars != text or len(chars) != len(st) or len(st) != len(en)
            or st != sorted(st) or en != sorted(en)
            or not all(0 <= a <= b and math.isfinite(b) for a, b in zip(st, en))):
        raise SystemExit('Zeichenzeitmarken passen nicht zum Sprechertext.')
    duration = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                        '-of', 'csv=p=0', str(folder / 'take.mp3')])
    if abs(float(duration) - en[-1]) > .25:
        raise SystemExit('Länge von Take und Zeitmarken weicht ab.')


def plan(ep):
    d = ep / 'narration'
    n = read(d / 'narration.json') if (d / 'narration.json').exists() else None
    rows = read(d / 'text.json') if (d / 'text.json').exists() else n['sentences'] if n else []
    if not rows or any(not r['spoken'].strip() or not r['text'].strip() or
                       not math.isfinite(r['gap']) or r.get('snap', 0) < 0 for r in rows):
        raise SystemExit('Satzplan fehlt oder ist ungültig.')
    v = read(PROFILE)
    outro = read(Path('assets/brand/outro/folgt-redline.json'))
    if v['voice_id'] != outro['voice_id'] or v['name'] != 'Thomas Schendel - Authoritative and Calm':
        raise SystemExit('Dokumentationsstimme prüfen.')
    text = saetze.sprechertext(rows).strip()
    key = digest([profile_id(v), text])
    if any((d / f).exists() for f in (*RAW, MANIFEST)) or n:
        if not all((d / f).is_file() for f in RAW):
            raise SystemExit('Unvollständige Aufnahme. Kein automatischer Ersatz.')
        legacy = not (d / MANIFEST).exists()
        if legacy and profile_id(v) != LEGACY:
            raise SystemExit('Altaufnahme ohne Profilnachweis. Profil prüfen.')
        if n:
            if n['take'] != 'take.mp3' or [s['spoken'] for s in n['sentences']] != [r['spoken'] for r in rows]:
                raise SystemExit('Sprechertext geändert. Alte Aufnahme vor neuer Freigabe archivieren.')
            if legacy:
                # Geprüfte Schnitte (z.B. 008/009) lassen Passagen des Roh-Takes aus.
                text = ''.join(read(d / 'alignment.json')['characters'])
                pos = 0
                for s in n['sentences']:
                    pos = text.index(s['spoken'], pos) + len(s['spoken'])
        check_take(d, text, key, legacy)
        key = None  # Vorhandene Aufnahme hat Vorrang vor jedem Cache.
    return key, v, text, rows, n


def generate(ep):
    key, v, text, _, _ = plan(ep)
    if not key or CACHE.exists() or not os.environ.get('ELEVENLABS_API_KEY'):
        raise SystemExit('Bestand vorhanden oder ELEVENLABS_API_KEY fehlt.')
    for f in ('QUELLEN.md', 'DRAMATURGIE.md', 'stil.json', 'scenes.json', 'media.json',
              'cover.json', 'cover.png', 'caption.txt', 'MEDIEN.md', 'VEROEFFENTLICHUNG.md'):
        if not (ep / f).is_file() or not (ep / f).stat().st_size:
            raise SystemExit('Vor der Vertonung ergänzen: ' + f)
    CACHE.mkdir(parents=True)
    voice.generate(v, text, CACHE / 'take')
    (CACHE / MANIFEST).write_text(json.dumps(manifest(CACHE, key), indent=2))
    check_take(CACHE, text, key)


def prepare(ep):
    key, _, text, rows, n = plan(ep)
    d = ep / 'narration'
    if key:
        if not (CACHE / MANIFEST).is_file():
            raise SystemExit('Kein Take. Spracharchiv einspielen oder Vertonung ausdrücklich freigeben.')
        check_take(CACHE, text, key)
        for f in (*RAW, MANIFEST):
            shutil.copyfile(CACHE / f, d / f)
    if not n:
        (d / 'spoken.txt').write_text(text)
        saetze.main(ep)
    else:
        # Geprüfte Quellgrenzen und Mix behalten, auch bei Änderungen der Pausen.
        for s, row in zip(n['sentences'], rows):
            s.update(text=row['text'], gap=row['gap'])
            if row.get('snap'):
                s['snap'] = row['snap']
            else:
                s.pop('snap', None)
        if n != read(d / 'narration.json'):
            (d / 'narration.json').write_text(json.dumps(n, ensure_ascii=False, indent=1) + '\n')


def ensure_beats(ep):
    path = ep / 'beatmap.json'
    if not path.exists():
        cfg = read(Path('config/formate.json'))
        fmt = read(ep / 'stil.json')['format']
        bm = beatmap.build(beats=cfg['formate'][fmt]['beats'], outro=cfg['outroBeats'])
        path.write_text(json.dumps(bm) + '\n')


if __name__ == '__main__':
    mode, folder = sys.argv[1:]
    ep = Path(folder)
    if mode == 'plan':
        key = plan(ep)[0]
        ensure_beats(ep)
        with open(os.environ['GITHUB_OUTPUT'], 'a') as output:
            print('key=' + (key or ''), file=output)
    elif mode == 'generate':
        generate(ep)
    elif mode == 'prepare':
        prepare(ep)
    else:
        raise SystemExit('plan | generate | prepare')
