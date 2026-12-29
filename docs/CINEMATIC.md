# Filmische Bildregie für neue Dokumentationen

Ab Folge 013 gilt dieses Profil automatisch für Short, Story und Doku. Die laufende Nummer bestimmt die Voreinstellung in `scripts/formate.mjs`. Der reguläre Befehl bleibt `npm run folge -- NUMMER`. Die Folgen bis einschließlich 012 behalten ihren Stand. Für einen getrennten Vergleichsschnitt ist `"cinematic": true` in dessen eigener stil.json möglich.

## Vor dem Schnitt

1. Im Ablauf je Abschnitt festhalten, was man aus dem Bild lernen soll. Eine Person bekommt ein Gesicht, ein Ort eine Karte, eine Entscheidung ein Dokument. Große Begriffe ergänzen das Motiv. Bilder verschiedener Tage im Bild datieren, Montagen als solche kennzeichnen und alle Bestandteile in media.json belegen.
2. In Bild 0 stehen Motiv und zentrale Aussage vollständig. Der Gegensatz muss bereits ohne Ton verständlich sein. In den ersten drei Sekunden einen sichtbaren Wechsel einplanen. Datum oder Ort ordnen ihn ein. Die Regeln in [WATCHTIME.md](WATCHTIME.md) bleiben gültig.
3. Standpunkt und Abstand nach Aussage wählen. Eine Menge erst aus Augenhöhe und dann von oben zeigen, falls beide Blickwinkel belegt sind. Bei einem Protokoll nur den entscheidenden Satz hervorheben. Die nächste Szene darf eine andere Textposition haben. Augen, Hände und relevante Textstellen freihalten.
4. Eine Anfangsfrage im Schlussbild beantworten. Ein wiederkehrender Ausschnitt kann dabei helfen. Kein festes Schema aus acht Stationen. Eine eigenständige Szene ist nur nötig, wenn sich die Information oder die Perspektive verändert.

## Schrift und Farbe

Für jedes Element in `texts` bestimmt `role` die Farbe. Der Renderer verwendet für neue Folgen keine frei gewählten Schriftfarben. Ein alter Wert in `color` hat keine Wirkung auf diese Schlagzeilen.

| Bedeutung | role | Farbe |
|---|---|---|
| Information, Name, Datum, Ereignis | info, name, date, event oder leer | Cremeweiß #EFE6D4 |
| Schlüsselzahl, wichtiger Ort, überraschende Erkenntnis | number, place, discovery | Signalgelb #FFD500 |
| Konflikt, emotionale Aussage, entscheidende Wendung | conflict, emotion, decision | Signalrot #F51C20 |

Eine Ortsangabe im normalen Erzählfluss bleibt cremeweiß. Gelb ist dem Ort vorbehalten, an dem die Geschichte eine entscheidende Wendung nimmt. Auf stark rotem Motiv `"redField": true` setzen. Das erzwingt Cremeweiß für alle Schlagzeilen dieser Einstellung. Dasselbe gilt für `redbg`. Auf hellem Material die passende Seite mit `shade` abdunkeln. Schwarz und Dunkelrot bilden den Hintergrund. Im Vergleich steht Rot für „Gefängnis“ und „einstimmig“, Gelb für Prag und die Zahl der Demonstrierenden.

Cremeweiß muss über die Folge mehr als die Hälfte der mit der Standzeit gewichteten Schlagzeilenfläche ausmachen. Die Prüfung verwendet die berechneten Satzrechtecke. Sie zählt weder Bildfarben noch das Logo. Sichtkontrolle bleibt notwendig. Keine automatische Unterstreichung. Für `linien` sind nur explizite Pfade mit `purpose` aus `route`, `border`, `front`, `timeline` oder `connection` vorgesehen. `unter` entfällt vollständig. Eine Linie muss tatsächlich eine Route, Grenze oder Beziehung erklären. Das Originaloutro bleibt separat.

## Einstellungen in scenes.json

Alle Einstellungen übernehmen `id`, `at`, `texts`, `cues` und `hinweis`. Bildschlüssel verweisen auf media.json und media/*.jpg. Der [Vergleichsschnitt](../edits/012-havel/scenes.json) enthält Beispiele aller acht Typen.

| Typ | Einsatz und Eingaben |
|---|---|
| cinePortrait | Historischer Freisteller über einer separat geführten Kulisse. `subject` braucht eine .cut.webp, `figure` die Position x, y und Breite w. `img` belegt den Hintergrund. Optional `light`, `bars` als Gitterpositionen und `release` in Frames. |
| closeup | Detail oder Blick im Archivfoto. `img` und optional `cam`. Auflösung und Beschnitt im Einzelbild prüfen. |
| archive | Großes Originalfoto mit sanfter Kamerafahrt. Auch das bisherige `photo` ohne solo und eine `card` mit Motiv nutzen diese Darstellung. Eine reine Textkarte braucht ein Bild. |
| geography | Land und verortete Stadt. karte.json enthält land, gesamt und orte wie im Vergleich. `view` enthält Start und Ende in Kartenkoordinaten, `city` den Ortsnamen, `note` Stand und Quelle. Optional `pin` als Cue und `label: false` bei separater Ortsüberschrift. |
| document | Faksimile oder gekennzeichneter Neusatz. `sheet` setzt x, y, w und angle. `travel` ist der Weg in Pixeln. `marks` enthält je eine normierte box [links, oben, rechts, unten] und den passenden cue. |
| crowd | Bewegung durch ein historisches Umfeld. `img` und optional `cam`. Bevorzugt eine seitliche Fahrt von der Einzelperson zur Menge. |
| contrast | Zwei belegte Motive mit eigener Blickführung. `img`, `right`, `cam`, `rcam`, optional `split` in Prozent. Schräger Bildschnitt ohne Leuchtkante. |
| payoff | Motiv aus dem Auftakt im veränderten Kontext. Felder wie cinePortrait. Den abschließenden Gedanken lange genug lesbar stehen lassen. |

Die bisherigen Spezialgrafiken bleiben verfügbar. Sternmotive nur bei historischem Bezug ausdrücklich wählen. Das Bildfeld misst 1920 × 1080. `shade` nimmt left, right, top, bottom oder none an. Für Schlagzeilen oben mindestens 32 px und seitlich 48 px freilassen, unten spätestens bei y 988 enden und die Anzahl der Quellenzeilen berücksichtigen. Keine langsame Einblendung. Nur der gesamte Block pulsiert um seinen Anker. Der Übergangseffekt greift nur auf die Bildebene, wenn `turn` und `glitch` beide true sind. Bei Dokument und Karte entfällt er auch dann.

Die Kamera interpoliert den normierten Fokus und den Zoom zwischen zwei Punkten mit sanftem Anlauf und Auslauf. Zoom mindestens 1. Aufeinanderfolgende Fahrten aus der erreichten Perspektive entwickeln. Bei einem beabsichtigten harten Schnitt eine deutlich andere Bildgröße wählen. Cues ändern die Kamerazeit nicht. Für Schnitte weiterhin `w:Wort` oder `b:Beat` verwenden. Im bestehenden Beat-Raster reagieren Bild, Schrift, Licht und Montage auf die Musik. Die Erzählstimme wird nie an das Raster beschleunigt.

## Titelbild und Freigabe

In cover.json setzt `kulisse` einen zweiten belegten Bildschlüssel hinter das Hauptmotiv, `rollen` je eine semantische Rolle pro Titelzeile. Ohne Kulisse wird das Hauptbild im Hintergrund abgedunkelt weitergeführt. `sternmotiv` nur mit inhaltlicher Begründung aktivieren. Bei einer Montage alle Fotografinnen und Fotografen im Nachweis aufführen. Profilvorschau, Mund, Titel, Aufrufzahl und Dauer kontrollieren. Logo, Folgenband und die Sicherheitszonen sind vorgegeben.

`npm test` prüft auch den Vergleich. `npm run vergleich -- 12` kopiert das Original und legt den abweichenden Schnitt aus edits/012-havel darüber. Es rendert lokal mit dem gespeicherten Take unter out/vergleich/012-havel/out/. Der Befehl ruft keinen Sprachdienst auf. Für neue Produktionen bleibt der vorhandene Actions-Workflow maßgeblich. Den fertigen Film auf Bildfehler, Lesbarkeit, Zeitbezug, Tonversatz und vollständiges Outro prüfen.

## Beat und Satz ab Folge 013

Der Lader aktiviert `beatLayout` für alle neuen Nummern. Der globale Frame ist die Summe aus Szenenstart und lokalem Bild. Die absolute Beatmap der Original-WAV enthält 145,02 BPM, 413,736 ms je Schlag und 57,6 ms Anschnitt. Der Anschnitt findet ausschließlich im Ton statt. Wie in der Claude-Referenz startet der Bildimpuls zwei Frames vor jedem Schlag. Der Hub beträgt 3,6 % auf dem Titel und 1,4 % auf dem Foto, auf der Eins jeweils mal 1,35. Die Kurve fällt exponentiell mit einer Zeitkonstante von 4,2 Frames ab. Sie läuft beim Schnitt weiter. Die Grundfahrt, der Puls und die festen Quellenangaben bleiben getrennt. Kein zusätzlicher Einfahrzoom.

Die Überschriften nutzen die originalen Fontsource-Dateien der Claude-Produktion (Stand 3d9bf5f). Sofia Sans Extra Condensed 900, Versalien, Laufweite −0,012 em, Zeilenhöhe 1, Grundlinienabstand 0,8 em bzw. 0,91 em vor Umlauten, keine Kontur und kein Schlagschatten. Breiten aus advance.json. Kleine Labels bleiben bei Schnitt 700, Bildnachweise in IBM Plex Mono 500. Der linke Anker liegt standardmäßig bei x = 80, die obere Zone bei y = 74. Unten bleibt zusätzlich Platz für die Nachweise. Die Breite wird auch an der stärksten Beatspitze geprüft.

Pro Szene eine Zone wählen und den Hintergrund dort abdunkeln. Zeilen in natürlicher Leserichtung schreiben. Höchstens drei Zeilen und eine Akzentfarbe pro gleichzeitig sichtbarem Block. Gemeinsames Ende per `bis`. Die nächste Gruppe beginnt wieder am selben Anker. Von Hand gesetzte Einzelpositionen werden ab 013 ignoriert. Breite und Höhe berücksichtigen alle noch aufzudeckenden Zeilen. Ein einzelnes Schlüsselwort oder eine Zahl am Zeilenanfang lässt sich mit `accent` abgrenzen.

```json
{
 "anchor":{"zone":"middle","x":80,"width":940},
 "cues":{"detail":"b:4","wechsel":"b:7"},
 "texts":[
  {"lines":["DAS ARCHIV"],"bis":"wechsel"},
  {"lines":["35 JAHRE SPÄTER"],"role":"number","accent":"35","von":"detail","bis":"wechsel"},
  {"lines":["DIE EIGENE AKTE"],"von":"wechsel"}
 ]
}
```

Zonen sind `top`, `middle` und `bottom`. Nur bei ausdrücklich bestelltem Jahrestagseinstieg gilt `"einstieg":"jahrestag"` in stil.json. Dann muss die Jahreszahl ab Bild null sichtbar und der gesprochene Zeitbezug bis 3,1 Sekunden vollständig sein. Bei einer festen Gesamtlänge einschließlich Outro den letzten Beat begrenzen, etwa mit `python3 scripts/beatmap.py --format story --beats 103 --total-seconds 45 --out episodes/013-stasi/beatmap.json`. Das Raster und die Stimme bleiben unverändert. Ohne diese Angabe kommt das Outro wie gewohnt hinzu.

Für den Schnitt nach einer neuen Aufnahme kann Actions optional mit `nur_ton=true` nach dem Ton stoppen. Die echte Aufnahme und die Zeitmarken sichern, Pausen und Szenen einrichten, prüfen und anschließend mit `vertonen=false` fertigstellen. Der normale Komplettlauf bleibt Standard.
