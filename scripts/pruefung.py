"""Prueft die fertige Videodatei, nicht nur den Quelltext: python3 scripts/pruefung.py episodes/<folge> out/<folge>.mp4

Schreibt out/kontrolle/<folge>/pruefung.md, pruefung.json und kontrollbilder.jpg. Beendet sich mit Fehler, wenn ein Punkt nicht stimmt.
Braucht ffmpeg und numpy.
"""
import json, pathlib, re, subprocess, sys
import numpy as np
def ff(*a): return subprocess.run(['ffmpeg', '-hide_banner', '-nostats', *a], capture_output=True)
def ton(p, sr=8000): return np.frombuffer(ff('-v', 'error', '-i', str(p), '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-').stdout, np.float32)
def main(ep, film):
    ep = pathlib.Path(ep); bm = json.loads((ep / 'beatmap.json').read_text()); fps = bm['fps']; info = bm['durationInFrames']; ganz = bm.get('totalFrames', info); P = []; aus = pathlib.Path('out/kontrolle') / ep.name; aus.mkdir(parents=True, exist_ok=True)
    ok = lambda n, w, b: P.append(dict(punkt=n, wert=w, ok=bool(b)))
    j = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate,nb_read_packets,channels,sample_rate:format=duration', '-of', 'json', film], capture_output=True, check=True).stdout); v = next(s for s in j['streams'] if s['codec_type'] == 'video'); a = next((s for s in j['streams'] if s['codec_type'] == 'audio'), None)
    ok('Aufloesung und Bildrate', f"{v['width']} x {v['height']}, {v['r_frame_rate']}", (v['width'], v['height'], v['r_frame_rate']) == (1920, 1080, f'{fps}/1')); ok('Bilder', f"{v['nb_read_packets']} von {ganz}", int(v['nb_read_packets']) == ganz)
    dauer = float(j['format']['duration']); ok('Gesamtdauer', f'{dauer:.2f} s', abs(dauer - ganz / fps) < .1); K = json.loads(pathlib.Path('config/formate.json').read_text()); st = json.loads((ep / 'stil.json').read_text()) if (ep / 'stil.json').exists() else {}; fm = K['formate'][st.get('format', K['standard'])]; ok(f"Informationsteil, Format {fm['name']}", f'{info / fps:.2f} s', fm['von'] <= info / fps <= fm['bis'])
    if ganz > info: ok('Markenoutro', f'{(ganz - info) / fps:.2f} s', 1.5 <= (ganz - info) / fps <= 2.51)
    w = json.loads((ep / 'words.json').read_text())['words']; ok('Letztes Wort vor Ende des Informationsteils', f"{w[-1]['e']:.2f} s", w[-1]['e'] < info / fps); ok('Tonspur', f"{a['codec_name']}, {a['channels']} Kanaele" if a else 'fehlt', a)
    e = ff('-i', film, '-af', 'ebur128=peak=true', '-vn', '-f', 'null', '-').stderr.decode(); L = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1]); pk = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', e)[-1]); ok('Lautheit', f'{L} LUFS', -16 < L < -12); ok('Spitzenpegel', f'{pk} dBFS', pk < 0)
    m = pathlib.Path('public') / ep.name / 'mix.wav'
    if m.exists():
        x, y = ton(film), ton(m); i = 8000 * 20; n = min(8000 * 12, len(y) - i - 800, len(x) - i - 800); k = max(range(-800, 801), key=lambda k: float(np.dot(x[i + k:i + k + n], y[i:i + n]))); ok('Versatz Ton gegen Mischung', f'{k / 8:.1f} ms', abs(k / 8) < 40)
    # Bildinhalt: verkleinert dekodieren
    W, H = 96, 54; F = np.frombuffer(ff('-v', 'error', '-i', film, '-an', '-vf', f'scale={W}:{H}:flags=area', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-').stdout, np.uint8).reshape(-1, H, W, 3); hell = F.max((1, 2, 3)); schwarz = np.flatnonzero(hell < 40); ok('Leere schwarze Bilder', str(len(schwarz)), len(schwarz) == 0)
    s = F.astype(np.float32) / 255; l = np.where(s <= .04045, s / 12.92, ((s + .055) / 1.055) ** 2.4) @ np.array([.2126, .7152, .0722], np.float32); lo = l[0].copy(); hi = l[0].copy(); d = np.zeros_like(lo); E = np.zeros(l.shape, np.int16)
    for t in range(1, len(l)):
        x = l[t]; lo = np.minimum(lo, x); hi = np.maximum(hi, x); up = (x - lo >= .1) & (d <= 0); dn = (hi - x >= .1) & (d >= 0); b = up | dn; E[t] = b; lo = np.where(b, x, lo); hi = np.where(b, x, hi); d = np.where(up, 1, np.where(dn, -1, d))
    C = np.cumsum(E, 0); bl = (((C[fps:] - C[:-fps]) // 2) > 3).mean((1, 2)).max() * 100; ok('Blitze, Bildanteil mit mehr als 3 pro Sekunde', f'{bl:.0f} %', bl < 25)
    D = np.abs(np.diff(F.astype(np.int16), axis=0)).mean((1, 2, 3)); still = max((len(q) for q in ''.join('x' if v < .02 else ' ' for v in D).split()), default=0); ok('Laengster Stillstand', f'{still} Bilder', still < 12)
    # Schnitte: an jedem geplanten Schnitt muss sich das Bild wirklich aendern
    n = subprocess.run(['node', '--input-type=module', '-e', "import {load} from './scripts/build-episode.mjs';import {resolve} from './src/doc/timeline.mjs';console.log(JSON.stringify(resolve(load(process.argv[1])).map(s=>[s.id,s.from,s.frames])))", str(ep)], capture_output=True, text=True, check=True).stdout; S = json.loads(n); tr = sum(D[f - 1] > 3 for _, f, _ in S[1:]); ok('Szenenwechsel im Bild', f'{tr} von {len(S) - 1}', tr >= len(S) - 2)
    # Einstieg (ab Folge 6 Pflicht, siehe docs/WATCHTIME.md): Bild 0 zeigt ein Motiv, die Sprache setzt sofort ein, in den ersten fuenf Sekunden steht nichts laenger als 1,5 s
    if st.get('klar'):
        js = "import {load} from './scripts/build-episode.mjs';import {resolve} from './src/doc/timeline.mjs';console.log(JSON.stringify(resolve(load(process.argv[1])).flatMap(s=>[s.from,...s.cuts.map(c=>s.from+c.f),...Object.values(s.cues).map(f=>s.from+f)])))"
        T5 = sorted({0, 5 * fps, *(f for f in json.loads(subprocess.run(['node', '--input-type=module', '-e', js, str(ep)], capture_output=True, text=True, check=True).stdout) if f < 5 * fps)}); luecke = max(b - a for a, b in zip(T5, T5[1:])) / fps
        ok('Einstieg: Bild 0 mit Motiv', f'Kontrast {l[0].std():.2f}', l[0].std() > .06); ok('Einstieg: erstes Wort', f"{w[0]['t']:.2f} s", w[0]['t'] <= .6); ok('Einstieg: laengste Zeit ohne Wechsel bis 5 s', f'{luecke:.2f} s', luecke <= 1.5)
        ff('-y', '-v', 'error', '-t', '5', '-i', film, '-vf', 'fps=4,scale=480:-1,tile=5x4:padding=4', '-frames:v', '1', '-q:v', '3', str(aus / 'einstieg.jpg'))
    # Kontrollbilder: der Einstieg dicht (dort springen die meisten ab), dann feste Zeitpunkte, letzter Infosatz und Outro
    B = sorted({round(t * fps) for t in (0, .5, 1, 1.5, 2, 3, 5, 10, 15, 22, 30, 37, 43, 50, 55) if t * fps < info - 60} | {info - 60, info - 8} | ({info + 2, info + (ganz - info) // 2, ganz - 2} if ganz > info else {ganz - 2}))
    ff('-y', '-v', 'error', '-i', film, '-vf', "select='" + '+'.join(f'eq(n,{b})' for b in B) + "',scale=480:-1,tile=4x6:padding=4", '-fps_mode', 'passthrough', '-frames:v', '1', '-q:v', '3', str(aus / 'kontrollbilder.jpg'))
    c = ep / 'cover.png'
    if c.exists(): h = c.read_bytes()[16:24]; g = (int.from_bytes(h[:4], 'big'), int.from_bytes(h[4:], 'big')); ok('Titelbild', f'{g[0]} x {g[1]}', g == (1080, 1920))
    gut = all(p['ok'] for p in P); (aus / 'pruefung.json').write_text(json.dumps(dict(folge=ep.name, bestanden=gut, punkte=P), ensure_ascii=False, indent=1))
    t = f'# Technische Prüfung · {ep.name}\n\nErgebnis: {"bestanden" if gut else "NICHT bestanden"}\n\n| Punkt | Wert | |\n|---|---|---|\n' + ''.join(f"| {p['punkt']} | {p['wert']} | {'ok' if p['ok'] else 'FEHLER'} |\n" for p in P); (aus / 'pruefung.md').write_text(t); print(t); sys.exit(0 if gut else 1)
if __name__ == '__main__': main(*sys.argv[1:])
