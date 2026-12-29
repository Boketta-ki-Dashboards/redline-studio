# Redline Studio · Anleitung für Agenten

Die vollständigen und verbindlichen Regeln stehen in [CLAUDE.md](CLAUDE.md) und gelten für jeden Agenten, auch Codex. Vor jeder Arbeit ganz lesen. Hier nur das Wichtigste, bei Widerspruch gilt CLAUDE.md.

1. **Einrichten:** npm ci. Musik, Referenzen und Logo liegen im Repository, nichts erneut anfordern.
2. **Folge wählen:** npm run folge -- 4 produziert alles für eine Folge, mit --nur=cover,caption nur einzelne Schritte. Kein Folgenname fest im Code.
3. **Format:** short 30 s, story 45 s, doku 60 s aus config/formate.json, gewählt in episodes/<folge>/stil.json. Das Markenoutro kommt zusätzlich, außer bei ausdrücklich fester Gesamtlänge inklusive Outro.
4. **Einstieg und Tempo (Watchtime 2.0 und Hook 3.0):** ab Bild 0 Motiv und Schlagzeile, bis Sekunde 5 ist der Kern klar, danach etwa alle 5 bis 7 Sekunden ein inhaltlicher Fortschritt. Hook 3.0: erst die stärkste Information (0 bis 2 s), dann Jahrestag oder Ort (2 bis 5 s), dann die Entwicklung. Nur auf ausdrücklichen Wunsch mit „Heute vor“ beginnen und den Jahrestagseinstieg gemäß CINEMATIC.md prüfen. Drei bewertete Hook-Varianten in DRAMATURGIE.md, nur die beste vertonen. "klar": 5 in stil.json. Alles in docs/WATCHTIME.md.
5. **Bildregie ab Folge 013:** [docs/CINEMATIC.md](docs/CINEMATIC.md) lesen. Für jedes Motiv einen passenden Szenentyp wählen. Cremeweiß dominiert. Gelb markiert Schlüsseldetails, Rot Konflikte und Entscheidungen. Keine dekorativen Linien, kein periodischer Glitch. Text ab dem ersten Bild lesbar halten. Originalpuls auf Text und Bild erhalten. Links bündig am gemeinsamen Anker aufbauen, maximal drei Zeilen und eine Akzentfarbe je Block. Logo, Beat-Raster und Ton beibehalten.
6. **Fakten vor Vertonung:** QUELLEN.md und DRAMATURGIE.md zuerst. Kein Bild ohne vollständigen Nachweis in media.json.
7. **Prüfen:** npm test, dann out/kontrolle/<folge> selbst ansehen, zuerst einstieg.jpg. Ein grüner Lauf genügt nicht.
8. **Unantastbar:** veröffentlichte Folgen, das Logo assets/brand/redline-logo.png, das Outro assets/brand/outro. Keine Schlüssel oder privaten Dateien ins Repository, es ist öffentlich.

**GitHub Actions für neue Dokus:** Vor dem ersten Render Abschnitt „Sprachproduktion in Actions“ in CLAUDE.md lesen. Nur mit ausdrücklicher Kostenfreigabe vertonen. Vorhandene Takes und Zeitmarken erhalten. Offline-Test mit `python3 scripts/test_sprachlauf.py`.
