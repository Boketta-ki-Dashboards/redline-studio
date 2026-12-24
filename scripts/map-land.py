"""Landkarte eines Landes mit Orten fuer den Szenentyp route.

python3 scripts/map-land.py <natural-earth-countries.geojson> Peru episodes/<folge>/karte.json "Lima:-77.04,-12.05" "Pucallpa:-74.55,-8.38"
Quelle: Natural Earth 1:10m, gemeinfrei. Mercator, Bildhoehe 1000. Nachbarlaender kommen als blasse Flaechen mit. Braucht shapely.
"""
import json, math, sys
from shapely.geometry import shape, box
from shapely.ops import unary_union
from shapely.validation import make_valid
gj, land, out, *orte = sys.argv[1:]
my = lambda b: math.degrees(math.log(math.tan(math.pi / 4 + math.radians(b) / 2)))
F = {f['properties']['ADMIN']: make_valid(shape(f['geometry'])) for f in json.load(open(gj))['features']}
g = F[land]; x0, y0, x1, y1 = g.bounds; pad = 6; k = 1000 / (my(y1) - my(y0)); P = lambda a, b: (round((a - x0) * k, 1), round((my(y1) - my(b)) * k, 1))
rahmen = box(x0 - pad * 2.2, y0 - pad, x1 + pad * 2.2, y1 + pad)
def path(q):
    o = []
    for p in (q.geoms if hasattr(q, 'geoms') else [q]):
        if p.geom_type == 'Polygon' and p.area > .02: o.append('M' + 'L'.join('%s %s' % P(a, b) for a, b in p.simplify(.02).exterior.coords[:-1]) + 'Z')
    return ''.join(o)
nb = {n: path(q.intersection(rahmen)) for n, q in F.items() if n != land and q.intersects(rahmen)}
O = {}
for o in orte: n, c = o.split(':'); a, b = map(float, c.split(',')); O[n] = P(a, b)
json.dump(dict(land=path(g), nachbarn={n: d for n, d in nb.items() if d}, breite=round((x1 - x0) * k), hoehe=1000, orte=O), open(out, 'w')); print(land, round((x1 - x0) * k), 'x 1000', O, list(nb))
