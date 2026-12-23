"""Karte der 15 Unionsrepubliken (Grenzen 1991) als SVG-Pfade.
Quelle: Natural Earth 1:10m, Fassung ne_10m_admin_0_countries_ukr (gemeinfrei). In dieser Fassung gehoert die Krim zur
Ukraine, so wie 1991 zur Ukrainischen SSR. Aufruf: python3 scripts/map-ussr.py <geojson> src/doc/ussr-map.json (braucht shapely)
"""
import json, math, sys
from shapely.geometry import shape, mapping, box
from shapely.ops import transform, unary_union
from shapely.validation import make_valid
N = dict(Russia='RU', Ukraine='UA', Belarus='BY', Lithuania='LT', Latvia='LV', Estonia='EE', Moldova='MD', Georgia='GE', Armenia='AM', Azerbaijan='AZ', Kazakhstan='KZ', Uzbekistan='UZ', Turkmenistan='TM', Kyrgyzstan='KG', Tajikistan='TJ')
r = math.radians; p1, p2, p0, l0 = r(48), r(68), r(56), r(88)
n = (math.sin(p1) + math.sin(p2)) / 2; C = math.cos(p1) ** 2 + 2 * n * math.sin(p1); rho = lambda p: math.sqrt(max(0, C - 2 * n * math.sin(p))) / n
def proj(x, y, z=None):
    X, Y = [], []
    for a, b in zip(x, y):
        a = a + 360 if a < -20 else a; t = n * (r(a) - l0); q = rho(r(b)); X.append(q * math.sin(t)); Y.append(-(rho(p0) - q * math.cos(t)))
    return X, Y
G = {}
for f in json.load(open(sys.argv[1]))['features']:
    nm = f['properties'].get('ADMIN'); k = N.get(nm) or ('KZ' if nm and nm.startswith('Baykonur') else None)
    if k: G.setdefault(k, []).append(make_valid(transform(proj, shape(f['geometry']))))
G = {k: unary_union(v) for k, v in G.items()}; print(sorted(G), len(G))
x0, y0, x1, y1 = unary_union(list(G.values())).bounds; W = 1720; s = W / (x1 - x0); H = (y1 - y0) * s
def path(g):
    o = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.geom_type != 'Polygon' or p.area * s * s < 5: continue
        for ring in [p.exterior, *[i for i in p.interiors if abs(shape(dict(type='Polygon', coordinates=[list(i.coords)])).area) * s * s > 12]]:
            o.append('M' + 'L'.join(f'{(a-x0)*s:.1f} {(b-y0)*s:.1f}' for a, b in ring.coords[:-1]) + 'Z')
    return ''.join(o)
out = {}
for k, g in G.items():
    q = g.simplify(.55 / s); c = max((g.geoms if hasattr(g, 'geoms') else [g]), key=lambda p: p.area).representative_point(); out[k] = dict(d=path(q), c=[round((c.x - x0) * s), round((c.y - y0) * s)])
crimea = transform(proj, shape(dict(type='Point', coordinates=[34.1, 45.2]))); print('Krim in UA:', G['UA'].contains(crimea), 'in RU:', G['RU'].contains(crimea))
json.dump(dict(width=W, height=round(H), republics=out), open(sys.argv[2], 'w')); print(round(H), {k: (len(v['d']), v['c']) for k, v in out.items()})
