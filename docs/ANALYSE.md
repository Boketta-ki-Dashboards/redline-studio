# Analyse der Referenzen und der Musik

Gemessen an den Dateien in `assets/`. Zeiten in Sekunden der jeweiligen Datei. Es geht nur um Gestaltung und Schnitt, keine Szenen übernehmen.

## Musik: matryoshka-ii.wav

- 105,999 s, 145,02 BPM, erster Schlag bei 0,058 s, genau 64 Takte. Beatlänge 0,4137 s, Taktlänge 1,655 s.
- Das Raster hält bis zum Ende, die Abweichung zwischen Anfang und Schluss beträgt rund 3 ms. Mit den 145 BPM aus `src/grid.mjs` entstehen über den ganzen Track höchstens 15 ms Versatz, weniger als ein Frame bei 60 fps.
- Kick auf dem Beat, Hi-Hat exakt auf der Achtel dazwischen. In `job.json` `"offset": 0.058` setzen, sonst liegt jeder Schnitt etwa 3 Frames zu früh.
- Bass und Kick bleiben durchgehend gleich laut, es gibt keinen Drop. Spannung entsteht nur in den Mitten:

| Takte | Zeit | Verlauf |
|---|---|---|
| 0–3 | 0,06–6,7 | fast nur Kick und Bass |
| 4–35 | 6,7–59,6 | Melodie dazu, gleichmäßig |
| 36–43 | 59,6–72,9 | dichteste Stelle, Höhepunkt Takt 42–43 |
| 44–63 | 72,9–106 | wechselhaft, kurze Lücken bei Takt 49–50 und 56 |

Folge: Die Dramaturgie muss aus Text, Sprache und Bild kommen. Der Track liefert nur den Puls.

## Hauptreferenz: beckenbauer.mp4 (57,4 s)

Läuft auf demselben Track, ab Trackanfang.

**Der Schnitt folgt der Stimme, nicht dem Beat.** Ein deutscher Sprecher trägt den Film. Von 39 harten Schnitten liegen 28 höchstens 0,1 s neben einem Wortbeginn (Median 0,05 s, bei zufälligen Schnitten wären es 0,12 s). Zum Beat besteht kein Zusammenhang.

**Das Bild springt auf jedem Beat.** (Nachtrag, in der ersten Fassung dieser Analyse übersehen.) Zwei Frames vor dem Schlag wird alles schlagartig größer und federt in etwa 150 ms zurück, auf die laufende Kamerafahrt von ca. 2,5 % pro Sekunde. Schrift auf Karten springt um rund 5 %, Porträts und Fotos um rund 0,9 %. Alle zwei Beats kommt auf der Achtel dazwischen ein kurzer seitlicher Ruck in Streifen dazu (ca. 0,1 s). Das ist der Kern des Gefühls.

**Der Beat arbeitet auch im Hintergrund.** Ab Einstellungsbeginn wechselt etwa alle 0,83 s (2 Beats) der Hintergrund, oder ein kurzer Glitch zündet. Erst im Finale (ab 54,97) wechselt das Bild auf jedem Beat. Das ist die Steigerung.

- Einstellungslänge 0,6–2,9 s, Median 1,5 s. Irgendein sichtbarer Wechsel alle 0,67 s, bei Merz und Lawrow alle 0,44 s.
- Zwei Welten: helles Rot mit schwarzer Schrift (`#fe1816` in der Mitte, `#790d0d` am Rand) und fast schwarzes Rot mit roter Schrift (`#430a0a` bis `#2d080a`). Dunkel ist für Porträts reserviert.
- Bildtypen: Schriftkarte, Porträt freigestellt auf Dunkel, Zähler (0 → 103), Foto mit Schrift, gekipptes Raster-Oval, Silhouette, Symbol (Auge), geteiltes Bild im Finale.
- Hintergründe der Schriftkarten: laufende Linien, Kreise, Diagonalstreifen, übergroßes Wort als Schatten.
- Schrift: schmale fette Grotesk (Wirkung wie Bebas Neue), Versalien, 19–30 % der Bildhöhe (Versalhöhe). Darunter eine sehr kleine normale Zeile mit dem Zusammenhang.
- Glitch: ca. 4–6 Bilder bei 30 fps. Erstes Bild heller oder dunkler, waagerechte Streifen versetzt, leichter Farbversatz, dann sofort ruhig. Überschrift erscheint kurz nach dem Bild, die kleine Zeile danach.
- Zwischen den Glitches wächst das Bild langsam und ohne Neustart.
- Musik konstant ca. 4 dB unter Original, kein hörbares Absenken unter der Stimme.
- Dramaturgie: Frage (7,5) → Symbol (9,0) → Chronologie mit Jahreszahlen → Tod → „Das Verrückteste“ (51,4) → Gegenüberstellung. Wiederkehrende Porträts verbinden Anfang und Ende.

## Zweite Referenz: merz-lawrow.mp4 (29,4 s)

Derselbe Track, um 0,33 s später eingesetzt. O-Ton in drei Sprachen (Deutsch, Englisch, Russisch) mit deutschen Zitaten.

- **Hier schneidet der Beat.** Auf praktisch jedem Beat wechselt der Bildausschnitt oder der Hintergrund (Raum ↔ glattes Rot). Der O-Ton läuft darunter durch.
- Die Schlagzeile steht 2–6 Beats und wechselt mit der Aussage.
- Die Person ist freigestellt und steht **vor** der Schrift. Dadurch entsteht Tiefe ohne Effekte.
- Schlagzeile 25–38 % der Bildhöhe, `#0a0000` auf `#e8001b`, im Raum `#b70019`.
- Das Zitat baut sich Zeile für Zeile auf. Feste Fußleiste mit Name, Ort, Datum und Quelle. Eigenes Feld „FAKT“ zur Einordnung.
- Musik in den ersten 2 s fast weg, danach ca. 6 dB unter Original, ab 25 s volle Lautstärke für Schlussfrage und Logo.

## Gegenentwurf: redline-v1.mp4 (13,2 s, ohne Ton)

- Ein einziges Layout für alle acht Karten, jede exakt 4 Beats lang.
- Auf **jedem** Beat derselbe harte Sprung: Platte wechselt Position und Größe, Schrift springt 40 px zurück, dieselben drei Balken blitzen auf. Bildänderung auf dem Beat 6–19, sonst 0,4. Das wirkt wie ein Neustart statt wie Bewegung.
- Schrift schrumpft mit der Textlänge von 21 % auf 9 % der Bildhöhe. Lange Texte verlieren dadurch jede Wucht.
- Keine Person, keine Aussage, keine Steigerung. Wellenform und Fortschrittsbalken sind reine Dekoration.

## Regeln für den Pilot

1. Schnitte auf Wortanfänge setzen. Bei O-Ton-Folgen Bildausschnitte auf den Beat.
2. Mindestens alle 0,7 s ein sichtbarer Wechsel: Schnitt, neuer Ausschnitt, neues Wort oder neuer Hintergrund. Motivwechsel auf jedem Beat nur im Finale.
3. Nie zweimal hintereinander derselbe Bildtyp mit demselben Hintergrund.
4. Die Kamerafahrt läuft über die ganze Einstellung durch. Darauf sitzt auf jedem Beat ein kurzer Puls, der auf die Fahrt zurückfedert. Verboten bleibt nur der Neustart wie in v1: feste Positionen, die sich im Kreis wiederholen.
5. Streifenruck alle zwei Beats, höchstens 0,1 s. Größerer Glitch höchstens 0,2 s und nur an wenigen Schnitten.
6. Schlagzeilen füllen die Breite, Versalhöhe möglichst 20–40 % des Bildes. Lieber ein Wort als ein Satz. Gesichter und Hauptmotiv nicht verdecken.
7. Personen freistellen und vor die Schrift setzen.
8. Dunkle Welt nur für Porträts und Wendepunkte.
9. Musik ca. 4 dB unter Original, für Schluss oder Pausen hochziehen.

## Was dem Projekt dafür fehlt

`src/index.jsx` kennt nur ein Layout mit fester Taktung. Für den Pilot braucht es eine Szenenliste mit eigenen Längen, die Bildtypen oben, eine Sprecherspur mit Wortzeiten und freigestellte Personen.

## Grenzen der Messung

- Wortzeiten stammen aus einer automatischen Transkription (Whisper small), Genauigkeit etwa ±0,1 s.
- Bei Beckenbauer ist die Musik zwischen 42 und 47,5 s nicht mehr eindeutig dem Track zuzuordnen. Aussagen zum Beat stützen sich dort nur auf die Zeit ab Einstellungsbeginn.
- Pegel sind aus dem gemischten Ton zurückgerechnet, also Näherungen.
