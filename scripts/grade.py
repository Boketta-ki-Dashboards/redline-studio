"""Duotone-Grading der Archivbilder.

python3 scripts/grade.py <ordner mit originalen> <ordner mit masken> episodes/001-letzter-tag
Rezepte stehen in episodes/<folge>/media.json. Braucht Pillow und numpy. Ergebnisse: media/<name>.jpg und media/<name>.cut.webp.
"""
import json, pathlib, sys
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageFilter
# Verlauf ueber die Helligkeit: Schwarz -> Weinrot -> Rot -> Archivweiss
PAL = {'dunkel': [(0, (9, 4, 6)), (.22, (40, 7, 10)), (.5, (122, 14, 16)), (.78, (226, 40, 33)), (1, (255, 158, 130))],
       'rot': [(0, (14, 3, 5)), (.3, (74, 7, 11)), (.58, (196, 17, 18)), (.82, (244, 38, 30)), (1, (255, 98, 74))],
       'papier': [(0, (22, 6, 8)), (.35, (112, 18, 18)), (.62, (214, 120, 98)), (1, (244, 230, 208))],
       'glut': [(0, (8, 3, 5)), (.4, (60, 8, 11)), (.7, (190, 24, 22)), (.9, (255, 92, 70)), (1, (255, 214, 190))]}
def lut(p):
    x = np.linspace(0, 1, 1024); return np.stack([np.interp(x, [a for a, _ in PAL[p]], [c[i] for _, c in PAL[p]]) for i in range(3)], 1)
def tone(im, r):
    a = np.asarray(im.convert('RGB'), np.float32) / 255; w = r.get('mix', [.35, .45, .2]); g = (a * w).sum(2)
    lo, hi = np.percentile(g, r.get('clip', [1, 99])); g = np.clip((g - lo) / (hi - lo), 0, 1)
    if r.get('local'):   # lokaler Kontrast fuer Gesichter und Papier
        G = Image.fromarray((g * 255).astype(np.uint8)); b = np.asarray(G.filter(ImageFilter.GaussianBlur(im.width * .035)), np.float32) / 255; g = np.clip(g + (g - b) * r['local'], 0, 1)
    g = g ** r.get('gamma', 1); c = r.get('contrast', 1.15); return np.clip((g - .5) * c + .5 + r.get('lift', 0), 0, 1)
def one(a):
    k, r, src, masks, ep = a
    if 'grade' in r:
        q = r['grade']; im = Image.open(pathlib.Path(src) / f'{r.get("file", k)}.jpg').convert('RGB'); m = pathlib.Path(masks) / q['mask'] if q.get('mask') else None
        mk = Image.open(m).convert('L').resize(im.size) if m else None
        if q.get('crop'): x0, y0, x1, y1 = q['crop']; b = (int(x0 * im.width), int(y0 * im.height), int(x1 * im.width), int(y1 * im.height)); im = im.crop(b); mk = mk.crop(b) if mk else None
        W = q.get('width', 2200); s = W / im.width; im = im.resize((W, round(im.height * s)), Image.LANCZOS); im = im.filter(ImageFilter.UnsharpMask(2.2, 60, 2)) if s > 1.05 else im
        g = tone(im, q); 
        if q.get('dimBg') and mk is not None: g = g * (q['dimBg'] + (1 - q['dimBg']) * np.asarray(mk.resize(im.size), np.float32) / 255)   # Himmel abdunkeln
        rng = np.random.default_rng(7); g = np.clip(g + rng.normal(0, q.get('grain', .018), g.shape), 0, 1)
        rgb = lut('dunkel' if q.get('pal') == 'natur' else q.get('pal', 'dunkel'))[(g * 1023).astype(int)].astype(np.uint8)
        if q.get('pal') == 'natur':   # Originalfarben, nur Kontrast und Korn (z. B. Earthrise in Folge 8)
            c = np.asarray(im, np.float32) / 255; c = np.clip((c - .5) * q.get('contrast', 1.06) + .5 + q.get('lift', 0), 0, 1); m0 = c.mean(2, keepdims=True); c = np.clip(m0 + (c - m0) * q.get('farbe', 1.12) + rng.normal(0, q.get('grain', .018), c.shape[:2])[..., None], 0, 1); rgb = (c * 255).astype(np.uint8)
        if q.get('spot'):   # einzelne rote Flaeche (Flagge) leuchten lassen
            x0, y0, x1, y1 = [int(v * n) for v, n in zip(q['spot'], [im.width, im.height] * 2)]; c = np.asarray(im, np.float32)[y0:y1, x0:x1]; k0 = np.clip((c[..., 0] / (c[..., 1:].max(2) + 1) - 1.35) / .5, 0, 1)[..., None]; k0 = k0 * np.clip(c[..., :1] / 150, .55, 1.1)
            rgb[y0:y1, x0:x1] = np.clip(rgb[y0:y1, x0:x1] * (1 - np.minimum(k0, 1)) + np.array([255, 46, 34]) * k0, 0, 255).astype(np.uint8)
        out = Image.fromarray(rgb); out.save(ep / 'media' / f'{k}.jpg', quality=86)
        if mk:
            a = np.asarray(mk.resize(im.size, Image.LANCZOS), np.float32) / 255; lo, hi = q.get('maskClip', [.25, .8]); a = np.clip((a - lo) / (hi - lo), 0, 1); al = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.1))
            o = out.convert('RGBA'); o.putalpha(al); o.save(ep / 'media' / f'{k}.cut.webp', quality=90, alpha_quality=95, method=4)
        print(k, out.size, 'mit Freisteller' if mk else '')
def main(src, masks, ep, *only):
    ep = pathlib.Path(ep); M = json.loads((ep / 'media.json').read_text()); (ep / 'media').mkdir(exist_ok=True)
    with Pool(4) as p: list(p.imap_unordered(one, [(k, r, src, masks, ep) for k, r in M.items() if not only or k in only]))
if __name__ == '__main__': main(*sys.argv[1:])
