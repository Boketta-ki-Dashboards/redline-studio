"""Setzt den Sprecher-Take auf das Beat-Raster und mischt ihn mit der Musik.

python3 scripts/narration.py episodes/001-letzter-tag
Liest narration/narration.json (Saetze mit Quellzeit a..b, Pause davor, snap = Raster in Beats),
schreibt words.json (Wortzeiten in Folgenzeit), public/<folge>/mix.wav sowie die Einzelspuren.
Das Sprechtempo bleibt unveraendert, verschoben werden nur die Pausen zwischen den Saetzen.
"""
import json, pathlib, re, subprocess, sys
import numpy as np
SR = 48000
def dec(p, ch, ss=0, t=None):
    c = ['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', str(p)] + (['-t', str(t)] if t else []) + ['-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(c, stdout=subprocess.PIPE, check=True).stdout, np.float32).reshape(-1, ch).copy()
def wav(p, y, flt=None):
    c = ['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(y.shape[1]), '-i', '-'] + (['-af', flt] if flt else []) + ['-ar', str(SR), '-c:a', 'pcm_s16le', str(p)]
    subprocess.run(c, input=y.astype(np.float32).tobytes(), check=True)
db = lambda x: 10 ** (x / 20)
OUTRO = pathlib.Path('assets/brand/outro/folgt-redline')   # .mp3 und .json mit Schnittpunkten
def main(ep):
    ep = pathlib.Path(ep); n = json.loads((ep / 'narration/narration.json').read_text()); bm = json.loads((ep / 'beatmap.json').read_text()); al = json.loads((ep / 'narration/alignment.json').read_text())
    beat = 60 / bm['bpm']; ganz = bm.get('totalDuration', bm['duration']); N = round(ganz * SR); mixcfg = {**dict(voice=-15.0, music=-6.5, duck=-3.0, tail=-2.5), **n.get('mix', {})}
    y = dec(ep / 'narration' / n['take'], 1)[:, 0]; out = np.zeros(N + SR); pos = 0; words = []; sents = []
    txt = ''.join(al['characters']); st = al['character_start_times_seconds']; en = al['character_end_times_seconds']; cur = 0
    for s in n['sentences']:
        t = pos + s['gap']
        if s.get('snap'): g = beat * s['snap']; t = round(t / g) * g
        a, b = max(0, s['a'] - .03), s['b'] + .07; q = y[int(a * SR):int(b * SR)].copy(); f = int(.02 * SR); q[:f] *= np.linspace(0, 1, f); q[-f:] *= np.linspace(1, 0, f)
        i = max(0, int((t - (s['a'] - a)) * SR)); out[i:i + len(q)] += q[:len(out) - i]
        j = txt.index(s['spoken'], cur); cur = j + len(s['spoken'])
        W = [dict(w=m.group(), t=round(t + max(0, st[j + m.start()] - s['a']), 3), e=round(t + min(s['b'], en[j + m.end() - 1]) - s['a'], 3)) for m in re.finditer(r'\S+', s['spoken'])]
        W[0]['t'] = round(t, 3); W[-1]['e'] = round(t + s['b'] - s['a'], 3); words += W
        sents.append(dict(text=s['text'], t=round(t, 3), e=round(t + s['b'] - s['a'], 3), beat=round(t / beat, 2))); pos = t + s['b'] - s['a']
    if bm.get('outroBeats'):   # festes Sprachasset, wird nie pro Folge neu erzeugt
        o = json.loads(OUTRO.with_suffix('.json').read_text()); q = dec(OUTRO.with_suffix('.mp3'), 1, o['a'], o['b'] - o['a'])[:, 0]; ziel = round((bm['duration'] + o['start']) * SR)
        if pos > bm['duration'] - .1: raise SystemExit(f'Sprache endet bei {pos:.2f} s, der Informationsteil schon bei {bm["duration"]:.2f} s')
        if o['start'] + o['b'] - o['a'] > ganz - bm['duration'] - .15: raise SystemExit('Outro ist zu kurz fuer den gesprochenen Satz')
        out[ziel:ziel + len(q)] += q
    (ep / 'words.json').write_text(json.dumps(dict(sentences=sents, words=words), ensure_ascii=False, indent=1) + '\n')
    pub = pathlib.Path('public') / ep.name; pub.mkdir(parents=True, exist_ok=True)
    wav(pub / 'voice.wav', out[:N, None], 'highpass=f=75,equalizer=f=230:t=q:w=1:g=-1.5,equalizer=f=3400:t=q:w=1.1:g=2.5,acompressor=threshold=-22dB:ratio=3:attack=6:release=110:makeup=1,alimiter=limit=0.8:level=disabled')
    v = dec(pub / 'voice.wav', 1)[:, 0]; v = np.pad(v, (0, max(0, N - len(v))))[:N]; act = np.abs(v) > .02; v *= db(mixcfg['voice']) / np.sqrt((v[act] ** 2).mean())
    m = dec(bm['source'], 2, bm['musicOffset'], ganz + .2)[:N]
    # sanftes Absenken: Huellkurve der Stimme, 60 ms hoch, 350 ms zurueck
    h = 480; e = np.array([np.sqrt((v[k:k + h] ** 2).mean()) for k in range(0, N, h)]); g = np.zeros(len(e)); x = 0
    for k, r in enumerate(e): z = 1.0 if r > db(-34) else 0.0; x += (z - x) * (.16 if z > x else .028); g[k] = x
    G = np.interp(np.arange(N), np.arange(len(g)) * h, g); end = pos; tt = np.arange(N) / SR; up = np.clip((tt - end) / .5, 0, 1)
    gain = db(mixcfg['music'] + G * mixcfg['duck'] + up * (mixcfg['tail'] - mixcfg['music'])); fade = np.clip((ganz - tt) / .9, 0, 1) ** 1.3
    m = m * (gain * fade)[:, None]; wav(pub / 'music.wav', m); mix = m + v[:, None]
    wav(pub / 'mix.wav', mix, 'alimiter=limit=0.89:attack=4:release=60:level=disabled')
    print('Sprache bis', round(end, 2), 's, Beat', round(end / beat, 1)); [print(f"{s['t']:6.2f} b{s['beat']:6.2f} {s['text']}") for s in sents]
if __name__ == '__main__': main(sys.argv[1])
