"""Karte mit Frontverlauf fuer den Szenentyp front: python3 scripts/map-front.py <natural-earth-countries.geojson> episodes/<folge>/karte.json

Kuesten nach Natural Earth, gemeinfrei, bewusst ohne heutige Staatsgrenzen. Die Westfront Ende 1914 ist aus bekannten Orten an der Linie schematisch verbunden. Braucht shapely.
"""
import json, math, sys
from shapely.geometry import shape, box
from shapely.ops import unary_union
from shapely.validation import make_valid
gj, out = sys.argv[1:]; my = lambda b: math.degrees(math.log(math.tan(math.pi / 4 + math.radians(b) / 2))); X0, Y1 = -12, 61; K = 1000 / (my(61) - my(35)); P = lambda a, b: (round((a - X0) * K, 2), round((my(Y1) - my(b)) * K, 2))
FRONT = [(2.75, 51.15), (2.86, 51.03), (2.88, 50.93), (2.97, 50.87), (2.93, 50.80), (2.90, 50.76), (2.92, 50.71), (2.90, 50.65), (2.84, 50.60), (2.78, 50.57), (2.76, 50.53), (2.77, 50.42), (2.80, 50.32), (2.75, 50.15), (2.70, 50.00), (2.74, 49.82), (2.80, 49.68), (2.88, 49.55), (3.10, 49.45), (3.40, 49.41), (3.75, 49.44), (4.00, 49.33), (4.20, 49.24), (4.60, 49.18), (4.95, 49.22), (5.20, 49.28), (5.42, 49.28), (5.62, 49.12), (5.55, 48.90), (5.75, 48.87), (6.10, 48.92), (6.45, 48.75), (6.75, 48.55), (6.98, 48.35), (7.05, 48.05), (7.08, 47.82), (7.15, 47.52)]
ABSCHNITT = [(2.97, 50.87), (2.93, 50.80), (2.90, 50.76), (2.92, 50.71), (2.90, 50.65), (2.84, 50.60), (2.78, 50.57), (2.76, 50.53)]   # britischer Abschnitt, etwa Ypern bis Givenchy
ORTE = {'Ypern': (2.885, 50.851), 'Ploegsteert': (2.88, 50.726), 'Lille': (3.06, 50.63), 'Paris': (2.35, 48.86), 'London': (-.12, 51.5), 'Berlin': (13.4, 52.52)}
L = unary_union([make_valid(shape(f['geometry'])) for f in json.load(open(gj))['features']]).intersection(box(-13, 34, 32, 62)); nah = box(-1.5, 47, 8.5, 53.5); G = [L.intersection(nah).simplify(.012), L.difference(nah).simplify(.13)]
def path(q): return ''.join('M' + 'L'.join('%s %s' % P(a, b) for a, b in p.exterior.coords[:-1]) + 'Z' for p in (q.geoms if hasattr(q, 'geoms') else [q]) if p.geom_type == 'Polygon' and p.area > .01)
s = lambda a, b, z: [*P(a, b), z]
json.dump(dict(land=path(unary_union([g.buffer(.06) for g in G]).buffer(-.06).simplify(.006)), front=[P(*o) for o in FRONT], abschnitt=[P(*o) for o in ABSCHNITT], orte={k: P(*v) for k, v in ORTE.items()}, laender={'FRANKREICH': P(3.0, 48.2), 'BELGIEN': P(4.75, 50.72), 'DEUTSCHES REICH': P(8.0, 50.1)}, sicht=dict(europa=s(7, 50, 1.6), front=s(4.9, 49.45, 6.2), flandern=s(3.05, 50.68, 36))), open(out, 'w')); print('ok', K)
