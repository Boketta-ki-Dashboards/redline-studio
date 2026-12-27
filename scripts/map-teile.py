"""Karte eines Bundesstaats mit seinen Teilen fuer den Szenentyp teile (Aufbau, Strecke, Zerfall).

python3 scripts/map-teile.py <natural-earth-countries.geojson> episodes/<folge>/karte.json "Slowenien=Slovenia" "Serbien=Republic of Serbia+Kosovo" ... --orte "Split:16.44,43.51" "Belgrad:20.46,44.81"
Quelle: Natural Earth 1:10m, gemeinfrei. Grenzen der Teile sind heutige Staatsgrenzen, also vorher pruefen, ob sie zur erzaehlten Zeit passen. Braucht shapely.
"""
import json, math, sys
from shapely.geometry import shape, box
from shapely.ops import unary_union
from shapely.validation import make_valid
gj, out, *r = sys.argv[1:]; rahmen = None  # --rahmen 5,15,110,68 schneidet grosse Laender auf einen Ausschnitt zu (ab Folge 9)
if '--rahmen' in r: j = r.index('--rahmen'); rahmen = box(*map(float, r[j + 1].split(','))); del r[j:j + 2]
i = r.index('--orte') if '--orte' in r else len(r); teile, orte = r[:i], r[i + 1:]
my = lambda b: math.degrees(math.log(math.tan(math.pi / 4 + math.radians(b) / 2)))
F = {f['properties']['ADMIN']: make_valid(shape(f['geometry'])) for f in json.load(open(gj))['features']}
if rahmen: F = {n: q.intersection(rahmen) for n, q in F.items() if q.intersects(rahmen)}
T = {t.split('=')[0]: unary_union([F[n] for n in t.split('=')[1].split('+') if n in F]) for t in teile}
g = unary_union([t.buffer(.004) for t in T.values()]).buffer(-.004); x0, y0, x1, y1 = g.bounds; k = 1000 / (my(y1) - my(y0)); P = lambda a, b: (round((a - x0) * k, 1), round((my(y1) - my(b)) * k, 1))
def path(q, tol=.05 if rahmen else .006, klein=.02 if rahmen else .0015):
    return ''.join('M' + 'L'.join('%s %s' % P(a, b) for a, b in p.simplify(tol).exterior.coords[:-1]) + 'Z' for p in (q.geoms if hasattr(q, 'geoms') else [q]) if p.geom_type == 'Polygon' and p.area > klein)
def mitte(q): c = max(q.geoms, key=lambda p: p.area) if hasattr(q, 'geoms') else q; c = c.representative_point() if not c.contains(c.centroid) else c.centroid; return P(c.x, c.y)
land = unary_union([q.intersection(box(x0 - 14, y0 - 6, x1 + 14, y1 + 6)) for q in F.values() if q.intersects(box(x0 - 14, y0 - 6, x1 + 14, y1 + 6))])
json.dump(dict(land=path(land, .08 if rahmen else .03, .05 if rahmen else .01), gesamt=path(g), teile={n: dict(d=path(q), mitte=mitte(q)) for n, q in T.items()}, breite=round((x1 - x0) * k), hoehe=1000, orte={o.split(':')[0]: P(*map(float, o.split(':')[1].split(','))) for o in orte}), open(out, 'w'), ensure_ascii=False)
print(round((x1 - x0) * k), 'x 1000', {n: mitte(q) for n, q in T.items()})
