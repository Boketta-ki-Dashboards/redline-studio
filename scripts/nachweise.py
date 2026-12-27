"""Schreibt die Tabelle in MEDIEN.md und die Liste der CC-BY-SA-Motive neu. python3 scripts/nachweise.py episodes/<folge>"""
import json, pathlib, re, sys
ep = pathlib.Path(sys.argv[1]); M = json.loads((ep / 'media.json').read_text()); p = ep / 'MEDIEN.md'; s = p.read_text()
def zeile(k, m):
    l = 'Gemeinfrei' if m['lizenz'] == 'Public domain' else (f"[{m['lizenz']}]({m['lizenzUrl']})" if m['lizenzUrl'] else m['lizenz'])
    if m['lizenz'] == 'Namensnennung' and m.get('credit'): l += ' (' + m['credit'].replace('|', '/')[:120] + ')'
    return f"| {k} | {m['motiv']} | {m['datum']} | {m['urheber']} | {l} | [{'Natural Earth' if 'naturalearth' in m['quelle'] else 'NASA' if 'nasa.gov' in m['quelle'] else 'Wikimedia Commons'}]({m['quelle']}) |"
kopf = '| Datei | Motiv | Datum | Urheber | Lizenz | Quelle |\n|---|---|---|---|---|---|\n'
a = s.index('| Datei |'); b = s.index('Eigene Grafiken'); s = s[:a] + kopf + '\n'.join(zeile(k, m) for k, m in M.items()) + '\n\n' + s[b:]
sa = ', '.join(k for k, m in M.items() if 'SA' in m['lizenz'])
s = re.sub(r'(betroffenen Motive ersetzen: )[^\n]*', lambda x: x.group(1) + sa + '.', s); p.write_text(s); print(len(M), 'Motive,', sa.count(',') + 1, 'davon CC BY-SA')
