"""Macht aus Text und Sprecher-Take die Satzliste fuer scripts/narration.py.

python3 scripts/saetze.py episodes/<folge> [--text]
narration/text.json: Liste aus text (sichtbar), spoken (gesprochen), gap (Pause davor), optional snap (Beat-Raster).
--text schreibt nur narration/spoken.txt fuer die Spracherzeugung, Absaetze entstehen an jedem snap.
Sonst werden die Satzgrenzen an den echten Pausen im Take gesucht und narration.json geschrieben.
"""
import json, pathlib, subprocess, sys

def sprechertext(T):
    P = []
    for t in T:
        if t.get('snap') or not P: P.append([])
        P[-1].append(t['spoken'])
    return '\n\n'.join(' '.join(p) for p in P)


def main(ep, *opt):
    d = pathlib.Path(ep) / 'narration'; T = json.loads((d / 'text.json').read_text())
    if '--text' in opt:
        s = sprechertext(T); (d / 'spoken.txt').write_text(s); return print(len(s), 'Zeichen gesprochen')
    import numpy as np
    al = json.loads((d / 'alignment.json').read_text()); txt = ''.join(al['characters']); st = al['character_start_times_seconds']; en = al['character_end_times_seconds']
    y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(d / 'take.mp3'), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], stdout=subprocess.PIPE, check=True).stdout, np.float32)
    r = np.sqrt(np.convolve(y ** 2, np.ones(320) / 320, 'same'))[::80]; q = 20 * np.log10(r / np.percentile(r, 98) + 1e-9) < -42; S = []; i = 0
    while i < len(q):
        if q[i]:
            j = i
            while j < len(q) and q[j]: j += 1
            if (j - i) * .005 >= .1: S.append((i * .005, j * .005))
            i = j
        else: i += 1
    pos = 0; seg = []
    for t in T: i = txt.index(t['spoken'], pos); pos = i + len(t['spoken']); seg.append((i, pos - 1))
    out = []; a = S[0][1] if S and S[0][0] < .05 else st[seg[0][0]]
    for k, (t, (i, j)) in enumerate(zip(T, seg)):
        if k + 1 < len(seg):
            m = (en[j] + st[seg[k + 1][0]]) / 2; c = [p for p in S if p[0] - .3 <= m <= p[1] + .3]
            g = max(c, key=lambda p: p[1] - p[0]) if c else (en[j], st[seg[k + 1][0]])
            if not c: print('Keine Pause nach:', t['text'])
        else: g = next((p for p in S if p[1] >= len(y) / 16000 - .05 and p[0] > st[i]), (min(en[j] + .05, len(y) / 16000), 0))
        out.append(dict(text=t['text'], spoken=t['spoken'], a=round(a, 3), b=round(g[0], 3), gap=t['gap'], **({'snap': t['snap']} if t.get('snap') else {}))); a = g[1]
    alt = json.loads((d / 'narration.json').read_text()) if (d / 'narration.json').exists() else {}
    (d / 'narration.json').write_text(json.dumps(dict(take='take.mp3', **({'mix': alt['mix']} if 'mix' in alt else {}), sentences=out), ensure_ascii=False, indent=1) + '\n')
    print('Sprechzeit', round(sum(s['b'] - s['a'] for s in out), 2), 's, Pausen laut Plan', round(sum(s['gap'] for s in out), 2), 's')
if __name__ == '__main__': main(*sys.argv[1:])
