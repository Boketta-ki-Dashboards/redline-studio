"""Karte einer Weltgegend fuer den Szenentyp region (Orte, Strecke, Wellenringe).

python3 scripts/map-region.py <natural-earth-countries.geojson> episodes/<folge>/karte.json --rahmen 36,-16,112,30 --nah 92,-1,106,15 --orte "Phuket:98.30,8.13" "Epizentrum:95.98,3.30"
Kuesten nach Natural Earth 1:10m, gemeinfrei, ohne Staatsgrenzen. nah bekommt mehr Kuestendetail. Mercator, Bildhoehe 1000. Braucht shapely.
"""
import argparse, json, math
from shapely.geometry import shape, box
from shapely.ops import unary_union
from shapely.validation import make_valid
a = argparse.ArgumentParser(); a.add_argument('geojson'); a.add_argument('out'); a.add_argument('--rahmen', required=True); a.add_argument('--nah'); a.add_argument('--orte', nargs='*', default=[]); a = a.parse_args()
my = lambda b: math.degrees(math.log(math.tan(math.pi / 4 + math.radians(b) / 2))); x0, y0, x1, y1 = map(float, a.rahmen.split(',')); k = 1000 / (my(y1) - my(y0)); P = lambda u, v: (round((u - x0) * k, 2), round((my(y1) - my(v)) * k, 2))
L = unary_union([make_valid(shape(f['geometry'])).buffer(.01) for f in json.load(open(a.geojson))['features']]).intersection(box(x0, y0, x1, y1))
n = box(*map(float, a.nah.split(','))) if a.nah else None; G = [L.intersection(n).simplify(.02), L.difference(n).simplify(.14)] if n else [L.simplify(.04)]
d = ''.join('M' + 'L'.join('%s %s' % P(u, v) for u, v in p.exterior.coords[:-1]) + 'Z' for p in unary_union([g.buffer(.004) for g in G]).geoms if p.area > .004)
json.dump(dict(land=d, breite=round((x1 - x0) * k), hoehe=1000, orte={o.split(':')[0]: P(*map(float, o.split(':')[1].split(','))) for o in a.orte}), open(a.out, 'w'), ensure_ascii=False); print(round((x1 - x0) * k), 'x 1000', len(d))
