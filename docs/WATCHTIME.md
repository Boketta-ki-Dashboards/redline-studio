# Watchtime · Curiosity Reloops

Gilt für jede neue Dokumentationsfolge. Ein starker Anfang reicht nicht, der Film muss unterwegs immer wieder einen neuen Grund liefern, dranzubleiben.

## Drei Werkzeuge

1. **The Missing Piece.** Einen Teil der Geschichte zeigen und ein entscheidendes Detail zunächst offen lassen. Beispiel: „Doch sie weiß etwas Entscheidendes.“ Jede geöffnete Frage wird im Film beantwortet. Ist die Antwort ungeklärt, sagt der Film genau das.
2. **Escalation.** Die Lage spitzt sich durch echte Ereignisse und ihre Folgen zu. Keine erfundenen Wendepunkte, keine leeren Versprechen.
3. **The Method.** Zusammenhänge erklären: Wie hat das funktioniert, warum hat jemand so gehandelt? Wer zuschaut, soll die Geschichte danach verstehen.

## Regeln

- Sofort mit dem Inhalt anfangen. Keine Begrüßung, kein Intro, kein Logo am Anfang.
- **Hook 3.0, feste Reihenfolge ab Folge 8:** Sekunde 0 bis 2 die stärkste Information, also die außergewöhnlichste Zahl, Person, Handlung oder Tatsache, gesprochen und groß im Bild. Sekunde 2 bis 5 Jahrestag, Ort oder Zusammenhang. Ab Sekunde 5 direkt in die Entwicklung. Also „Zehnmal um den Mond. Heute vor 58 Jahren kamen diese drei Männer zurück.“ statt „Heute vor 58 Jahren kamen …“. Der Schlüsselbegriff fällt in der ersten Sekunde, der erste Satz ist nach höchstens rund 3 Sekunden gesagt, ohne die Stimme zu beschleunigen.
- **Sekunde 0 bis 2 (höchste Priorität):** Ab Bild 0 Motiv und Schlagzeile, der Gegensatz der Geschichte ist auch ohne Ton zu verstehen. Die ersten gesprochenen Worte tragen schon Inhalt. Das Bild darf der Sprache vorausgreifen: Die Kernzahl oder der Schlüsselbegriff steht ab Bild 0 da, auch wenn das Wort erst gleich gesprochen wird. Verboten sind Schwarzbild, langsame Aufblende, Vorwort, alleinstehende Orts- oder Jahresangabe, Frage ohne Zusammenhang und verschachtelte Texttafeln.
- **Bis Sekunde 5:** Klar ist, worum es geht, was daran außergewöhnlich ist und warum es sich lohnt dranzubleiben. Kein zweiter Anfang, keine nachgeschobene Einleitungsfrage. Die erste Auflösung oder neue Tatsache nicht hinauszögern.
- **Jahrestag:** Fällt die Veröffentlichung auf den Jahrestag, gehört „Heute vor … Jahren“ in den zweiten Satz, nie an den Anfang. Er gibt der starken Information Gewicht, darf sie aber nicht verzögern. Nur verwenden, wenn genau das beschriebene Ereignis an diesem Datum stattfand. Der Film ist dann an den Tag gebunden, das steht in VEROEFFENTLICHUNG.md.
- **Alle 5 bis 7 Sekunden ein inhaltlicher Fortschritt**, in jedem Format: neue Tatsache, Entscheidung, Folge, überraschende Zahl, Zusammenhang, Auflösung, Wendepunkt oder Perspektivwechsel. Nicht jedes Mal eine Frage, keine Floskeln wie „Doch dann geschah etwas Unglaubliches“. Die Tatsachen tragen die Spannung, die Geschichte bleibt jederzeit verständlich, Genauigkeit geht vor.
- Offene Fragen Schritt für Schritt auflösen. Neue Fragen entstehen aus dem, was gerade erklärt wurde.
- Keine Wiederholungen, kein Strecken, keine leeren Ankündigungen wie „Das glaubst du nie“.
- Im Informationsteil nie zum Folgen auffordern. Das übernimmt allein das Markenoutro.
- Der letzte Informationssatz muss hängen bleiben. Am besten greift er den Anfang wieder auf.
- Wird es zu lang, vorne kürzen und die Auflösung behalten.

## Ablauf

1. Fakten prüfen und QUELLEN.md anlegen, samt Widersprüchen zwischen den Quellen.
2. DRAMATURGIE.md im Folgenordner schreiben, bevor vertont wird. Zuerst **drei kurze Hook-Varianten**, je 1 bis 5 Punkte für Verständlichkeit, Genauigkeit, Kontrast, Bild, Sprechbarkeit und die ersten zwei Sekunden. Nur die beste wird vertont, nie mehrere Fassungen rendern. Dann der Ablauf mit den Spalten Zeit, Kerninformation, offene Frage, neue Entwicklung, Hauptmotiv, Schlüsselbegriff, Auflösung, kein Abschnitt länger als 7 Sekunden.
3. Abschnitte ohne neue Frage, neue Information oder Auflösung umschreiben oder streichen.
4. Erst dann vertonen. Danach die Zeiten in der Übersicht nachziehen.
5. Nach dem Render out/kontrolle/<folge>/einstieg.jpg ansehen: 20 Bilder aus den ersten fünf Sekunden. npm test und pruefung.py prüfen Schlagzeile ab Bild 0, erstes Wort, Wechsel, Hook-Varianten und die Abschnittslängen ab Folge 6 automatisch.

Vorbilder: episodes/002-juliane-koepcke/DRAMATURGIE.md (doku), episodes/004-weihnachtsfrieden/DRAMATURGIE.md (story), episodes/005-tito/DRAMATURGIE.md (Personenporträt über ein Ereignis), episodes/006-tilly-smith/DRAMATURGIE.md und episodes/007-slowenien/DRAMATURGIE.md (Watchtime 2.0 mit Hook-Varianten), episodes/008-apollo8/DRAMATURGIE.md und episodes/009-amin/DRAMATURGIE.md (Hook 3.0, short und story)

## Aufbau nach Format

- **short, 30 s:** 0–3 außergewöhnliche Aussage, 3–10 Kontext, 10–22 überraschende Entwicklung, 22–30 Auflösung.
- **story, 45 s:** 0–4 Einstieg, 4–10 Einordnung, 10–20 Entwicklung, 20–32 Wendepunkt, 32–40 Auflösung, 40–45 Schlussaussage.
- **doku, 60 s:** wie Folge 1 bis 3.

Das sind Richtwerte. Die Längen stehen in config/formate.json.

## Was die Zahlen bisher sagen

Folge 3 (63,8 s, 298 Aufrufe): im Schnitt 20,5 s gesehen, also 32 %, knapp 6 % bis zum Ende, größter Verlust bei Sekunde 2, danach flache Kurve. 64 % der Aufrufe kamen aus der Suche. Die Stichprobe ist klein, das ist eine Arbeitshypothese und kein Beweis. Folgerungen: Einstieg verdichten, kürzere Formate erproben, Beschreibung suchbar schreiben. Nicht gefolgert: ein anderer Schnittstil.

Folge 4 (48,4 s, 372 Aufrufe): im Schnitt 13,1 s gesehen, also rund 27 %, knapp 5 % bis zum Ende, 95 % der Aufrufe über Für-dich. Die kürzere Fassung wurde anteilig nicht länger gesehen als Folge 3. Aufrufe bisher: Folge 1 414, Folge 2 124, Folge 3 1.399, Folge 4 372. Das politische Personenporträt lief am besten. Folge 5 erprobt deshalb wieder 60 s, eine Person im Mittelpunkt und ein emotionales Ereignis als Einstieg. Auch das sind kleine Stichproben.

Folge 5 (63,7 s, 357 Aufrufe): im Schnitt 31 % gesehen, größter Verlust schon bei Sekunde 1, danach noch 76 % dabei, 9 Speicherungen, 92 % Für-dich. Stand 26. Dezember 2026: Folge 1 428, Folge 2 129, Folge 3 1.618, Folge 4 399, Folge 5 357 Aufrufe. Gemeinsam ist allen Folgen der Einbruch in den ersten Sekunden, unabhängig von der Länge. Daraus folgt Watchtime 2.0: Einstieg und Informationsdichte verbessern, Stil beibehalten. Die Daten stammen aus verschiedenen Zeitpunkten nach der Veröffentlichung und beweisen nichts über den Algorithmus.

Folge 6: nach vier Sekunden noch 31 % dabei, trotz lesbarer Schlagzeile. Folge 7 nannte die entscheidende Zahl (88,5 Prozent) erst nach rund sechs Sekunden. Beide begannen mit „Heute vor … Jahren“. Daraus folgt Hook 3.0: zuerst die Information, dann das Datum. Ob das hilft, zeigen erst Folge 8 und 9, auch das ist eine Arbeitshypothese.
