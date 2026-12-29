# Redline Studio · Medien für die Produktion

Alle drei Referenzvideos und die vollständige Musik liegen im Repository. Keine Chat-Anhänge anfordern. Bei einem frischen Checkout zuerst npm ci ausführen. Alternativ genügt node scripts/restore-audio.mjs ohne weitere Abhängigkeiten. Der Befehl setzt assets/audio/parts/wav.00 und wav.01 verlustfrei zusammen und prüft SHA-256. Die generierte WAV bleibt lokal und wird bei GitHub Actions ebenfalls aus den Teilen erzeugt.

- assets/audio/matryoshka-ii.wav ist der Originaltrack von drenchrome. Stereo, PCM 16 Bit, 44.100 Hz. Erste deutliche Transiente bei ungefähr 0,058 s, ca. 145,02 BPM. Das Beat-Raster an der WAV prüfen. Für prepare.py in job.json "useOriginalTrack": true und gewünschten "offset" in Sekunden setzen.
- assets/references/beckenbauer.mp4 ist die Hauptreferenz für historische Montage (@the_eye). Der Ausschnitt beginnt bei 4,20 s der Bildschirmaufnahme.
- assets/references/merz-lawrow.mp4 dient als Referenz für Reden und Typografie (@paragraf_263).
- assets/references/redline-v1.mp4 ist der stumme Gegenentwurf. Die repetitiven Positionswechsel und Animationsneustarts vermeiden.

Beide TikTok-Referenzen sind auf den 16:9-Bildbereich zugeschnitten. Die eingeblendeten TikTok-Buttons ignorieren. Nur den Stil analysieren, keine fremden Szenen oder Logos für die Produktion übernehmen. Die Verfügbarkeit der Dateien ist keine Lizenz für eine Veröffentlichung. Keine weiteren Rohaufnahmen oder privaten Dateien einchecken. Diese Medienanleitung bei der Weiterentwicklung erhalten.

## Zwei Sprachformate

1. **Dokumentation und Erklärvideo.** Eine einzige deutsche Männerstimme führt durch die ganze Folge. Profil und Voice-ID in voices/erzaehler-doku.json. Kein Adam, auch nicht als Ersatz. Keine Stimme, kein Tempo und kein Branding aus anderen Projekten. Tempo bleibt natürlich, bei Überlänge Text kürzen. O-Töne historischer Personen nicht unter die Erzählung legen. Qualitätsreferenz ist episodes/001-letzter-tag, Vorbild für Aufbau und Ablauf episodes/002-juliane-koepcke.
2. **Internationale Rede.** Originalstimme und Originalsprache zusammenhängend erhalten, keine deutsche Stimme darüber. Person rechts, deutsche Übersetzung links in kurzen Sinneinheiten synchron zum Gesagten, lange Aussagen auf mehrere Einblendungen verteilen, Schlüsselwörter dürfen größer sein. Sichtbar sind Name, Funktion zum Redezeitpunkt, Datum, Quelle und der Hinweis „Übersetzung“. Zitat und Einordnung getrennt zeigen, Behauptungen nicht als Fakt ausgeben. Bildausschnitte und Hintergründe wechseln auf dem Beat, Silben und Aussagen werden nicht zerschnitten. Noch nicht als eigener Szenentyp gebaut, bisher über prepare.py.

## Drei Erzählformate (ab Folge 4)

Zentral in config/formate.json, je Folge gewählt in episodes/<folge>/stil.json, z. B. {"format": "story", "klar": 5, "linie": true}. Ohne stil.json gilt das bisherige Format doku ohne Akzent und ohne Linie, so bleiben Folge 1 bis 3 unverändert.

| Format | Information | Beats | Geeignet für |
|---|---|---|---|
| short (REDLINE SHORT) | rund 30 s | 73 | eine überraschende Tatsache |
| story (REDLINE STORY) | rund 45 s | 109 | ein Ereignis mit einem Wendepunkt |
| doku (REDLINE DOKU) | rund 60 s | 145 | komplexe Geschichten, wie Folge 1 bis 3 |

- Format nach dem Stoff wählen, nennt der Auftrag eines, gilt dieses. Nie strecken, nie schneller sprechen lassen, bei Überlänge Text kürzen. Die Zahl der Beats darf leicht abweichen, die Grenzen (von, bis) prüfen Tests und pruefung.py.
- Das Markenoutro kommt immer obendrauf und zählt nie zur Informationszeit. Formatnamen erscheinen nicht im Film.
- Beat-Map: python3 scripts/beatmap.py --format story --out episodes/<folge>/beatmap.json, genaue Zahl mit --beats.

## Die ersten zwei Sekunden (ab Folge 4)

Bei Folge 3 sprangen die meisten bei Sekunde 2 ab. Deshalb: ab Bild 0 ein Motiv, das den Gegensatz der Geschichte ohne Ton zeigt, dazu eine Schlagzeile und der stärkste Satz. Kein Schwarzbild, kein Intro, keine Texttafel, keine alleinstehende Jahreszahl, kein stehendes Bild, keine zweite Eröffnung („Aber wie kam es dazu?“). Vorbild: Szene hook in Folge 8. Ab Folge 013 richten sich Kamera, Licht und Übergänge nach der filmischen Bildregie.

Ab Folge 6 zusätzlich (Watchtime 2.0, Einzelheiten in docs/WATCHTIME.md):

- Bis Sekunde 5 ist der außergewöhnliche Kern verstanden, danach etwa alle 5 bis 7 Sekunden ein inhaltlicher Fortschritt.
- **Hook 3.0 (Pflicht ab Folge 8):** Sekunde 0 bis 2 die stärkste Information (Zahl, Person, Handlung) gesprochen und groß im Bild, Sekunde 2 bis 5 Jahrestag, Ort oder Zusammenhang, ab Sekunde 5 die Entwicklung. „Heute vor … Jahren“ steht im zweiten Satz, nie am Anfang, und nur wenn genau dieses Ereignis an dem Datum stattfand. npm test prüft das.
- Drei bewertete Hook-Varianten in DRAMATURGIE.md, nur die beste vertonen.
- "klar": 5 in stil.json ist Pflicht: In den ersten fünf Sekunden zerschneidet der Ruck nur das Bild, die Schlagzeile liegt unversehrt darüber. Bis Folge 012 können einzelne Szenen davon abweichen. Ab Folge 013 bleibt die gesamte Typografie vom Bildversatz getrennt. Hintergrund: In Folge 5 zeigte die Analyse bei Sekunde 1 das zerschnittene Wort WEINTEN. Das war der gewollte Ruck (0,1 s), er darf entscheidende Wörter aber nicht unlesbar machen.
- npm test und pruefung.py prüfen das automatisch, Bilder in out/kontrolle/<folge>/einstieg.jpg.

## Verbindliche Bildregie ab Folge 013

Vor jedem neuen Schnitt [docs/CINEMATIC.md](docs/CINEMATIC.md) lesen. Der Renderer aktiviert das Profil automatisch. Der normale Produktionsbefehl und die drei Formate bleiben gleich.

- Cremeweiß #EFE6D4 dominiert. Signalgelb #FFD500 steht für wichtige Zahlen, Orte und überraschende Fakten. Signalrot #F51C20 markiert Konflikte und Entscheidungen. Jede Schlagzeile erhält ihre Farbe aus der Rolle. Auf intensiv rotem Bildfeld redField setzen.
- Keine Unterstreichungen, keine dekorativen Trennlinien, keine austauschbaren Textfolien. Bildwechsel und Kameraposition aus dem Inhalt entwickeln. Einleitendes Motiv im Schlussbild auflösen, wenn die Geschichte es trägt.
- Vergleich und Original getrennt halten. Für die Vergleichsfassung von 012 ausschließlich npm run vergleich -- 12 verwenden. Die bisherigen Stilparameter für Folgen bis einschließlich 012 bleiben erhalten.

- Szenentypen dazu: gegen (zwei Seiten mit Trennlinie, ab cue auf dreht sie sich zur Verbindung und gibt mitte frei, ball0 springt auf dem Beat), front (Karte aus scripts/map-front.py), strahl (Zeitstrahl). buehne (Hintergrund oder Schraffur mit beliebig vielen Freistellern, zeichen beschriftet Montagen und Symbolbilder) und teile (Bundesstaat aus scripts/map-teile.py: Teile nacheinander aufbauen, Strecke zwischen zwei Orten, Zerfall) gibt es ab Folge 5. Ab Folge 6: region (Weltgegend aus scripts/map-region.py mit Orten und Wellenringen), tafel (Kreidezeichnung, Entstehung eines Tsunamis), kette (Weitergabe einer Nachricht von Person zu Person), anteil (Prozentwert als Raster, der Rest wird nie pauschal Nein genannt), in teile zusätzlich hervor und umriss. Ab Folge 8 in src/doc/raum.jsx: orbit (Mond mit gezeichneten Umlaufbahnen und Raumschiff) und flug (Schema Erde und Mond, Reise oder Rückseite). In media.json lässt "pal": "natur" die Originalfarben stehen, nur für Bilder, deren Farbe die Aussage ist (Earthrise). "hinweis": [Text, x, y, Marke für das Ende] setzt in jeder Szene ein lesbares Schildchen, die Marke ist optional. Ort und Jahr gehören hinein, sobald ein Foto nicht vom erzählten Tag oder Ort stammt, auch bei Dokumenten und Unterschriften. Über jede Szene legbar: "linien" (nur funktionale Pfade) und "ball" (freigestellter Gegenstand fliegt oder rollt).

## Dokumentationsfolge bearbeiten

- episodes/<folge>/scenes.json ist die Schnittliste. Zeitmarken: "w:Panzer" (Wortanfang), "w:die#2" (zweites Vorkommen), "b:132.5" (Beat), "s:12.3" (Sekunde), jeweils mit "+0.1" verschiebbar. cam ist [Fokus x, Fokus y, Zoom] für Anfang und Ende.
- narration/narration.json legt Satzpausen und Beat-Raster fest. media.json enthält Rechte und Grading. Kein Bild ohne vollständigen Nachweis einsetzen.
- Ablauf: npm run folge -- 2 (Ton, Szenen, Film, Titelbild, Beschreibung, Prüfung, Paket). Ohne Nummer wird die höchste Folge genommen, mit --nur=film,pruefung einzelne Schritte. Alle Skripte wählen die Folge über scripts/folgen.mjs, nirgends einen Folgennamen fest eintragen. Einzelbilder mit npm run bilder. Tests mit npm test.
- Neuer Sprechertext: narration/text.json schreiben (text sichtbar, spoken gesprochen), python3 scripts/saetze.py <ordner> --text, damit die Stimme erzeugen (scripts/voice.py), dann scripts/saetze.py ohne --text für die Satzgrenzen, scripts/beatmap.py --beats n --outro 6. Die Zahl der Beats richtet sich nach dem Format (145 Beats sind 60 s, 109 sind 45 s). Jede Aufnahme per Spracherkennung gegenhören, Namen besonders. In Folge 7 klang „Titos“ wie „Titus“, „der Tod von Tito“ wird richtig gesprochen. Abkürzungen als Abkürzung schreiben: „KGB“ klingt richtig, die Umschrift „KAGEBE“ nicht. Dann nur den betroffenen Satz neu erzeugen und in den Pausen einsetzen, nicht die ganze Aufnahme.
- Zeitleiste, Sprechertext und Untertitel schreibt node scripts/zeitleiste.mjs <nummer>, Nachweise python3 scripts/nachweise.py <ordner>.
- Grafikszenen für jedes Thema in src/doc/grafik.jsx: route (Karte aus scripts/map-land.py), fall, bruch, lauf, tage, wochen, punkte, drei, datum (Kalendersprung), tv (Fernsehbild mit Störung), dach (Schwenk zwischen zwei Orten eines Gebäudes, Hubschrauber), gericht, bilanz (lange gegen kurze Zeit). Montagen und Schemata sind im Bild immer als solche beschriftet. Stammt ein Archivbild nicht vom erzählten Ereignis, steht das Jahr groß im Bild (tag, schild oder eigene Textzeile), nicht nur im kleinen Nachweis. Schlagzeilen liegen nie über dem Bildnachweis (unten, ab y 990) und verdecken keinen Kopf. Gibt es vom Kernmoment kein frei nutzbares Bild, ein Symbolbild nehmen: Personen als Silhouette oder mit abgedunkeltem Gesicht, im Bild sichtbar SYMBOLBILD, Herkunft in QUELLEN.md.
- Blitzgrenze: höchstens 25 % der Bildfläche mit mehr als drei Blitzen pro Sekunde, misst scripts/pruefung.py. Nichts mit starkem Hell-Dunkel-Wechsel schnell durchblättern. Auch schnelle Schwenks über kontrastreiche Motive (Bäume, Fassaden) treiben den Wert, dort die Kamerafahrt verkürzen.
- Das Beat-Raster in docs/ANALYSE.md bleibt maßgeblich. Ab Folge 013 keine periodischen Bildsprünge. Nur dramatische Übergänge dürfen kurz die Bildebene versetzen. Die Kamerafahrt läuft bei Wortwechseln weiter.
- texts sind Schlagzeilen: size, w und h sind Obergrenzen, die Schrift füllt den Platz selbst. pos o, m oder u. von und bis verweisen auf cues, hinten legt sie hinter die freigestellte Person. cuts schneidet innerhalb einer Szene auf anderen Ausschnitt oder anderes Bild.

## Watchtime

Jede neue Folge folgt docs/WATCHTIME.md (Curiosity Reloops): sofort Inhalt, starke erste Aussage, früh eine zentrale Frage, etwa alle 5 bis 7 Sekunden ein inhaltlicher Fortschritt, jede offene Frage wird beantwortet oder ehrlich als ungeklärt benannt. DRAMATURGIE.md vor der Vertonung schreiben.

## Markenoutro

- Nach der letzten Informationsszene folgt automatisch src/doc/BrandOutro.jsx mit dem Original-Block assets/brand/redline-logo.png. Gesprochen wird immer „Folgt Redline für mehr!“ aus assets/brand/outro/folgt-redline.mp3. Dieses Sprachasset ist fertig und wird nie neu erzeugt.
- Informationsteil und Outro sind getrennte Zeiten: beatmap.json hat durationInFrames (Information, Länge nach Format) und totalFrames (mit Outro, 6 Beats, rund 2,5 s). Das Outro darf den Informationsteil nie verkürzen. Keine weiteren Abspänne, keine Vorschau, keine Social-Symbole.
- Folge 1 ist ohne Outro veröffentlicht und bleibt so.

## Folgennummer und Titelbild

- Redaktionsplan: 001 Der letzte Tag der Sowjetunion, 002 Juliane Koepcke und LANSA-Flug 508, 003 Nicolae Ceaușescu und Weihnachten 1989, 004 Der Weihnachtsfrieden von 1914 (ersetzt den sowjetischen Weihnachtsbaum, der ist derzeit nicht geplant), 005 Der Tag, an dem Jugoslawien weinte (Tito), 006 Das Mädchen, das den Tsunami erkannte (Tilly Smith), 007 Als Slowenien Jugoslawien verlassen wollte, 008 Apollo 8 (short), 009 Hafizullah Amin und der Sturm auf den Palast. Nennt ein Auftrag eine Nummer, gilt diese, auch wenn eine Nummer dazwischen noch fehlt.

- Jedes neue Thema ist automatisch die nächste Folge. Der Ordner heißt episodes/<dreistellige Nummer>-<kurzname>. Ohne Vorgabe ist die Nummer die höchste vorhandene plus eins (node scripts/folgen.mjs --naechste). Nicht nachfragen. Änderungen an einer bestehenden Folge bekommen keine neue Nummer.
- Zu jeder Folge gehört ohne Aufforderung ein Titelbild, 1080 x 1920 hochkant. cover.json im Folgenordner anlegen (titel als drei kurze Zeilen, bild aus media.json, figur mit x, y und w, für Motive ohne Schultern schultern false), dann npm run cover -- <nummer>. Das Ergebnis ist episodes/<folge>/cover.png. Danach immer die Kontrollvorschau out/kontrolle/<folge>/cover-vorschau.png ansehen (3:4-Raster, Aufrufanzeige, kleine Kacheln, alle Titelbilder der Reihe nebeneinander). Die nachgestellte Oberfläche kommt nie ins Titelbild.
- Die Vorlage src/doc/Cover.jsx bleibt für die ganze Reihe gleich: freigestelltes Porträt, schräges rotes Band mit „FOLGE n“ aus dem Ordnernamen, Titel über die volle Breite, Logo oben rechts. Gesicht und Mund bleiben frei. Sicherheitszonen in src/doc/cover-layout.mjs: Titel höchstens 880 px breit, 100 px Rand, Unterkante spätestens y 1470, Zeilen höchstens 230 px. Darunter liegt im Profil die Aufrufanzeige, sie hatte beim ersten Titelbild SOWJETUNION verdeckt. Das Band setzt sich automatisch über den Titel.
- Ab Folge 4 endet der Titel schon bei y 1380 und ist höchstens 505 px hoch, weil TikTok in der Videoliste und Analyse die Videodauer unten über die Kachel legt. Das passiert automatisch (zone in cover-layout.mjs). Die Vorschau zeigt auch die Kachel mit Dauer. Bis Folge 012 färbt "akzent": 0 die erste Titelzeile gelb. Ab 013 gelten "rollen" und "kulisse" aus docs/CINEMATIC.md. "extra" setzt einen Gegenstand neben den Titel, figur.schnitt schneidet Personen am Bildrand weg.
- Veröffentlichte Titelbilder nicht überschreiben. "veroeffentlicht": true in cover.json schreibt stattdessen cover-optimiert.png.
- assets/brand/redline-logo.png ist der Thumbnail-Block, der Schriftzug „RED LINE STUDIO“ in Rot auf schwarzem Quadrat. Vom Auftraggeber dauerhaft für alle Titelbilder festgelegt, nicht austauschen. Das R-Zeichen mit der schrägen Linie ist davon unabhängig (z. B. Profilbild) und kommt nicht aufs Titelbild. Der Block gehört auf jedes Titelbild, nicht als Intro in den Film.

## TikTok-Beschreibung

- Gehört zu jeder Folge, in VEROEFFENTLICHUNG.md. Daraus erzeugt npm run caption -- <nummer> die gleichlautende caption.txt zum Kopieren.
- Zielwert rund 1.700 Zeichen, erlaubt sind 1.500 bis 1.900 einschließlich Hashtags. Genau 5 Hashtags. Vorbild ist die Beschreibung von Folge 1.
- Eigener lesenswerter Kurzbeitrag mit Zusatzwissen, keine Wiederholung des Sprechertexts. Fragender Einstieg, viele passende Emojis (mindestens eines pro Punkt), kurze Absätze, Frage an die Community, dezenter Hinweis auf die nächste Folge. Respektvoll, wenn es um Tote geht.
- Suchbegriffe, nach denen Leute wirklich suchen (Ereignis, Jahr, Beteiligte), stehen natürlich im Text, vor allem in den ersten zwei Sätzen. Rund zwei Drittel der Aufrufe von Folge 3 kamen aus der TikTok-Suche. Keine Aufzählung von Stichwörtern.
- Dazu ein Vorschlag für einen eigenen Kommentar unter dem Video, in VEROEFFENTLICHUNG.md nach einer Zeile mit ---. Er kommt nicht in caption.txt.
- KI-Stimme, Musik, Fotoquellen und Hauptquellen nennen. Im Abschlussbericht immer vollständig kopierbar ausgeben.

## Prüfung und Übergabe

- npm run folge endet mit scripts/pruefung.py. Es misst die fertige MP4: Länge, Bilder, Lautheit, Versatz, schwarze Bilder, Blitze, Stillstand, Schnitte. Bericht und Kontrollbilder liegen in out/kontrolle/<folge>. Die ersten fünf Sekunden sind dort dicht abgebildet (0, 0,5, 1, 1,5, 2, 3, 5 s). Die Kontrollbilder immer selbst ansehen, ein grüner Lauf allein genügt nicht.
- Das Paket out/redline-<folge> enthält MP4, cover.png, caption.txt, VEROEFFENTLICHUNG.md und QUELLEN.md. Der Workflow Redline liefert dasselbe als Artefakt redline-<folge> und die Kontrolle getrennt als kontrolle-<folge>. Das Repository ist öffentlich, Artefakte sind es damit auch.

## Sprachproduktion in Actions

- Für die Vertonung genügt das Repository Secret `ELEVENLABS_API_KEY` unter Settings → Secrets and variables → Actions. Nur im Originalrepository auf `codex/produktion-elevenlabs` manuell mit konkreter Folgennummer und `vertonen=true` starten. Dies ist die Kostenfreigabe. Kein Environment oder zusätzlicher Freigabeschritt. Vor dem Start Commit, Workflow, Skripte und Text prüfen. Schreibzugriff nur vertrauenswürdigen Personen geben, da auch andere Workflows ein Repository Secret verwenden können.
- Neue Folge wie oben vollständig vorbereiten, einschließlich Quellen, Dramaturgie, Medien, Szenen, Stil, Cover samt PNG, Beschreibung samt caption.txt und narration/text.json. Bestehende beatmap.json bleibt maßgeblich. Fehlt sie, verwendet Actions die Formatvorgabe samt sechs zusätzlichen Outro-Beats. Bei einer neuen Folge dürfen Take, Alignment, Satz- und Wortzeiten noch fehlen.
- Für NUMMER die vorbereitete Folge einsetzen. Start mit `gh workflow run render.yml --ref codex/produktion-elevenlabs -f format=Dokumentation -f folge=NUMMER -f vertonen=true`. Nur bei ausdrücklich genehmigten Kosten. Beim normalen Render `-f vertonen=true` weglassen. Der lokale Befehl `npm run folge -- NUMMER` bleibt für vorbereitete Aufnahmen gleich und ruft ElevenLabs nie auf.
- Vorrang hat die vollständige Aufnahme im Folgenordner. Sonst prüft Actions den Cache anhand des gesprochenen Textes einschließlich Absätzen und der Stimmeinstellungen. Nur bei fehlendem Take und Cache darf der erste Versuch eines freigegebenen manuellen Laufs scripts/voice.py aufrufen. Bei widersprüchlichen Dateien anhalten. Nur bei einer neuen, unveröffentlichten Fassung alte Aufnahme samt Alignment, take-info.json und narration.json vorher getrennt archivieren. Bei API-Fehlern erst Verbrauch und vorhandene Aufnahmen prüfen.
- Der Cache ist branchabhängig und kann verfallen. Die öffentlichen Artefakte vor Ablauf (30 Tage) prüfen und für dauerhafte Wiederverwendung sichern. `stimme-…` enthält take.mp3, alignment.json und take-info.json für narration/. `zeitmarken-…` in den Folgenordner entpacken. Aussprache, Satzgrenzen, Watchtime und Kontrollbilder prüfen und die freigegebenen Dateien mit der neuen Folge versionieren. Kein automatischer Commit. Fehlt der Cache später, zuerst das Archiv einspielen.

### Gemeinsamer Produktionsstand ab 013

Für alle neuen Folgen gilt [Beat und Satz](docs/CINEMATIC.md#beat-und-satz-ab-folge-013). Bild und Versalsatz pulsieren auf dem ursprünglichen Raster. Ein linker Anker je Szene, höchstens drei Zeilen und eine Akzentfarbe je Block. Am Anker neu beginnen. Nur bei explizitem Auftrag gelten die dort beschriebenen Ausnahmen für einen Jahrestagseinstieg oder eine feste Gesamtlänge einschließlich Outro. Keine Änderung des Sprechtempos.
