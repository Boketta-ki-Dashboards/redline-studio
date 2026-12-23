"""Beat-Map aus der Original-WAV: absolute Zeiten, keine gerundeten Beatlaengen.

python3 scripts/beatmap.py --start 0 --beats 144 --out episodes/001-letzter-tag/beatmap.json
Zeit 0 der Folge ist genau der Schlag --start. Der WAV-Versatz steckt nur in musicOffset.
"""
import argparse, json, pathlib
FIRST, BPM = 0.0576, 145.02   # an assets/audio/matryoshka-ii.wav gemessen, siehe docs/ANALYSE.md
def build(start=0, beats=144, fps=60):
    t = lambda k: k * 60 / BPM
    return dict(source='assets/audio/matryoshka-ii.wav', bpm=BPM, firstBeat=FIRST, startBeat=start, beats=beats, fps=fps,
                musicOffset=round(FIRST + t(start), 6), duration=round(t(beats), 6), durationInFrames=round(t(beats) * fps),
                times=[round(t(k), 5) for k in range(beats + 1)], frames=[round(t(k) * fps) for k in range(beats + 1)])
if __name__ == '__main__':
    p = argparse.ArgumentParser(); p.add_argument('--start', type=int, default=0); p.add_argument('--beats', type=int, default=144); p.add_argument('--fps', type=int, default=60); p.add_argument('--out', required=True)
    a = p.parse_args(); m = build(a.start, a.beats, a.fps); pathlib.Path(a.out).write_text(json.dumps(m) + '\n'); print(m['durationInFrames'], 'Frames', m['duration'], 's, Musik ab', m['musicOffset'])
