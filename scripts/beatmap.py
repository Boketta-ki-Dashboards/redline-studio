"""Beat-Map aus der Original-WAV: absolute Zeiten, keine gerundeten Beatlaengen.

python3 scripts/beatmap.py --format story --out episodes/<folge>/beatmap.json   (short 30 s, story 45 s, doku 60 s, siehe config/formate.json)
python3 scripts/beatmap.py --beats 148 --outro 6 --out episodes/<folge>/beatmap.json   (genaue Zahl der Beats, --beats geht vor)
Zeit 0 der Folge ist genau der Schlag --start. Der WAV-Versatz steckt nur in musicOffset.
"""
import argparse, json, pathlib
FIRST, BPM = 0.0576, 145.02   # an assets/audio/matryoshka-ii.wav gemessen, siehe docs/ANALYSE.md
def build(start=0, beats=144, fps=60, outro=0, total_seconds=None):
    t = lambda k: k * 60 / BPM
    ges = beats + outro
    d = dict(source='assets/audio/matryoshka-ii.wav', bpm=BPM, firstBeat=FIRST, startBeat=start, beats=beats, fps=fps,
                musicOffset=round(FIRST + t(start), 6), duration=round(t(beats), 6), durationInFrames=round(t(beats) * fps),
                times=[round(t(k), 5) for k in range(ges + 1)], frames=[round(t(k) * fps) for k in range(ges + 1)])
    # beats, duration und durationInFrames beschreiben nur den Informationsteil. Das Outro kommt immer obendrauf.
    if outro:
        d.update(outroBeats=outro, totalDuration=round(t(ges), 6), totalFrames=round(t(ges) * fps))
    if total_seconds is not None:
        # Festes Sendefenster: nur den letzten angebrochenen Beat begrenzen.
        if not outro or not t(ges-1) < total_seconds <= t(ges) or not 1.5 <= total_seconds-t(beats) <= 2.51:
            raise ValueError('Beatanzahl und Gesamtlänge passen nicht zusammen')
        if not (float(total_seconds)*fps).is_integer():
            raise ValueError('Die Gesamtlänge muss auf einem Bild enden')
        d.update(totalDuration=total_seconds, totalFrames=round(total_seconds*fps), fixedDuration=True)
    return d
if __name__ == '__main__':
    p = argparse.ArgumentParser(); p.add_argument('--start', type=int, default=0); p.add_argument('--beats', type=int); p.add_argument('--format', help='short, story oder doku'); p.add_argument('--fps', type=int, default=60); p.add_argument('--outro', type=int, default=0, help='Beats des Markenoutros nach dem Informationsteil, ueblich 6'); p.add_argument('--out', required=True)
    p.add_argument('--total-seconds', type=float, help='Feste Gesamtlänge einschließlich Outro')
    a = p.parse_args(); K = json.loads((pathlib.Path(__file__).parent.parent / 'config/formate.json').read_text())
    if a.format: a.beats = a.beats or K['formate'][a.format]['beats']; a.outro = a.outro or K['outroBeats']
    m = build(a.start, a.beats or 144, a.fps, a.outro, a.total_seconds); pathlib.Path(a.out).write_text(json.dumps(m) + '\n'); print(m['durationInFrames'], 'Frames Information', m['duration'], 's, gesamt', m.get('totalDuration', m['duration']), 's, Musik ab', m['musicOffset'])
