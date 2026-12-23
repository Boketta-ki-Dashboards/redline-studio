# Redline Studio V2 · Verbindlicher Produktionsauftrag 001

Produziere jetzt die erste vollständige historische Kurzfolge „Der letzte Tag der Sowjetunion“ für den 35. Jahrestag im Dezember 2026. Geplanter Upload am 25. Dezember 2026. Arbeite in dieser Sitzung und auf dem bestehenden Produktionsbranch weiter. Du verantwortest Recherche, Text, Stimme, Medienauswahl, Schnitt, Remotion-Implementierung, Prüfung und fertige MP4. Der Nutzer übernimmt das Veröffentlichen. Dies ist der vollständige Auftrag. Keine weitere Prompt-Nachricht abwarten.

## Ausgangspunkt

Lies CLAUDE.md und docs/ANALYSE.md. Erhalte die Ergebnisse und die bereits vorhandenen Änderungen. Der bisherige Verzicht auf Erzähler ist aufgehoben. Die folgenden Stimmregeln ersetzen alle früheren abweichenden Angaben. Bleibe ausschließlich in Boketta-ki-Dashboards/redline-studio. Kein FrankfurtRedNews-Intro, Branding, Abspann oder Stimmenprofil. Führe die fertige Analyse nur dort weiter, wo es für Schnitt und Sprachvergleich nötig ist. Keine erneute Anforderung der vier Medien.

- npm ci oder node scripts/restore-audio.mjs stellt assets/audio/matryoshka-ii.wav verlustfrei her. Vor der Produktion prüfen.
- assets/references/beckenbauer.mp4 ist die Hauptreferenz für Sprechweise, Porträts, Rhythmus und Finale.
- assets/references/merz-lawrow.mp4 zeigt das zweite Format für Originalreden.
- assets/references/redline-v1.mp4 zeigt die zu behebenden Neustarts der Animation.
- Keine Bilder, Worte, Stimmenaufnahmen, TikTok-Elemente oder Logos aus den Referenzclips in die Folge übernehmen.

## Zwei dauerhafte Sprachformate

1. Dokumentation und Erklärvideo (Pilot). Eine einheitliche männliche deutschsprachige Erzählerstimme führt vom ersten Satz bis zur Auflösung durch die Geschichte. Kurze natürliche Atempausen und Raum für das Schlussbild lassen. Kein stummer Textfilm. Keine zweite Erzählerstimme. Kein Adam, auch nicht als Fallback, kein aus Frankfurt übernommenes 1,20×-Tempo. Für die Pilotfolge Gorbatschows TV-Rede bevorzugt als Bild unter deutscher Erzählung zeigen. Keine konkurrierenden Stimmen.
2. Internationale Rede (für spätere Folgen). Originalstimme und Originalsprache zusammenhängend erhalten. Person rechts, präzise deutsche Übersetzung links in kurzen, lesbaren Sinneinheiten synchron zum Gesagten. Bei langen Aussagen mehrere aufeinanderfolgende Einblendungen. Kurze Schlüsselwörter dürfen größer sein. Name, Funktion zum Redezeitpunkt, Datum und Quelle sichtbar machen. Übersetzung kenntlich machen, Zitate von Einordnungen trennen und die Behauptung des Sprechers nicht als gesicherten Fakt ausgeben. Keine deutsche Stimme darüberlegen. Einstellungen und Hintergründe auf musikalische Akzente wechseln, keine Silben oder Aussagen zerschneiden. Dieses Format jetzt dokumentieren, keine zweite Folge herstellen.

## Deutsche Stimme auswählen

Gesucht ist die Sprecherwirkung des Beckenbauer-Clips. Nutze eine verfügbare, für das Projekt freigegebene deutsche Katalogstimme. Klare hochdeutsche Aussprache, kompakte Sätze, lebendige Betonung, glaubwürdig und direkt. Keine übertriebene Trailer-Tiefe, kein Werbeton. Orientierungswert aus dem gemischten Referenzton nach Reduktion der Musik: abschnittsweise geschätzte mittlere Grundfrequenz (Median) etwa 124–136 Hz. Dies ist kein Identitätsnachweis und keine Vorgabe zum künstlichen Pitchen.

Prüfe bei vorhandenem ElevenLabs-Zugang zuerst die deutschen Katalogstimmen Leon Stern – Rich and Deep und Helmut Stieglbauer – Deep and Dynamic sowie bei Bedarf eine besser passende deutsche Stimme. Katalog und Hörproben: https://elevenlabs.io/de/text-to-speech/german . Prüfe die tatsächliche Verfügbarkeit und Voice-ID im Konto. Keine erfundene ID. Keine dieser Stimmen ist als Original bestätigt. Keine Stimmkopie aus der Referenz erzeugen und keine fremden Aufnahmen an einen Klondienst senden.

Vergleiche zunächst vorhandene Hörproben. Falls mit bereits autorisiertem Zugang möglich, teste die aussichtsreichsten Stimmen mit demselben kurzen Text und der Musik im Hintergrund: „Moskau, 25. Dezember 1991. An diesem Abend tritt Michail Gorbatschow vor die Kamera. Kurz darauf wird über dem Kreml die rote Flagge eingeholt.“ Prüfe Aussprache, Satzmelodie, Pausen, Verständlichkeit über dem Bass und Ähnlichkeit im Erzählstil. Wähle die passendste erlaubte Stimme eigenständig und protokolliere Auswahl, Modell, Voice-ID, Tempo und Einstellungen reproduzierbar. Speichere das Profil getrennt von anderen Projekten. Keine zusätzlichen Käufe, neuen Abos oder ungefragten kostenpflichtigen Dienste. Keine Schlüssel in Commits, Ausgaben oder Logs. Wenn ElevenLabs fehlt, prüfe gleichwertige bereits verfügbare deutsche Stimmen. Falls keine geeignete Stimme verfügbar ist, erledige alle unabhängigen Aufgaben, liefere Text und Bildvorschau und benenne den konkreten fehlenden Zugang. Keine minderwertige Ersatzstimme im Finalmaster.

## Redaktion und Erzählbogen

Erzähle, warum zwei verschiedene Dezembertage als Ende der UdSSR erinnert werden. Einstiegsvorschlag: „Als die rote Flagge über dem Kreml eingeholt wurde, hatte die Sowjetunion ihren letzten Präsidenten verloren. Das formelle Ende folgte einen Tag später.“ Prüfe den Wortlaut historisch und optimiere ihn für gesprochene Sprache. Die ersten Sekunden sollen eine konkrete Szene zeigen. Schreibe einen durchgängigen deutschen Text mit ungefähr 125–145 Wörtern als Ausgangspunkt. Passe ihn nach Messung der tatsächlichen Sprache an. Lieber kürzen als unnatürlich beschleunigen. Keine erfundenen Zeitzeugen, keine erfundenen Zitate, kein politischer Werbeton.

Orientierung für 144 Beats, ungefähr 59,58 Sekunden. Verschiebe Szenengrenzen nach den betonten Wörtern. Die Angaben sind keine starren Karten.

- Beat 0–12: Kreml, Dezemberabend, Fahnenmast. Früh die Frage aufwerfen, warum es zwei Enddaten gibt.
- 12–32: Kurze Rückblende auf 1922, die Dimension der Union und Alltag in verschiedenen Republiken. „Fast 69 Jahre“ ist präziser als 69 vollendete Jahre. 15 Republiken im passenden historischen Zeitraum einordnen.
- 32–56: Reformen, Augustputsch 1991 und wachsende Unabhängigkeitsbestrebungen. Zeige Menschen und Orte, keine bloße Abfolge von Jahreszahlen.
- 56–84: 8. Dezember, Vereinbarung von Belarus, Russland und der Ukraine. 21. Dezember, Alma-Ata. Erkläre knapp, was sich politisch änderte. Historisch korrekte Karte oder Dokumente verwenden.
- 84–108: 25. Dezember, Gorbatschows Fernsehansprache und Rücktritt als Präsident der UdSSR. Gesicht und Atempausen wirken lassen.
- 108–120: Die sowjetische Flagge wird eingeholt, die russische Trikolore gehisst. Gib dieser Einstellung Zeit.
- 120–136: 26. Dezember, der Rat der Republiken stellt das Ende der UdSSR fest. Löse die Eingangsfrage mit einem verständlichen Satz auf.
- 136–144: Kurze Folge unterschiedlicher Motive auf einzelnen Beats, dann ruhiges Schlussbild „СССР / 1922–1991“. Schlusswort vor dem letzten Bild ausklingen lassen. Kein generischer CTA.

Prüfe Fakten vor dem Render an Primärquellen und unabhängigen historischen Darstellungen. Einstiegspunkte:
- https://nsarchive.gwu.edu/document/27273-document-10-memorandum-telephone-conversation-gorbachev-bush-december-25-1991-last
- https://kvia.com/ap-national-news/2021/12/25/gorbachevs-resignation-30-years-ago-marked-the-end-of-ussr/
- Für den 26. Dezember die Erklärung Nr. 142-Н des Rates der Republiken prüfen. Für den 8. und 21. Dezember die Vereinbarungen und die Erklärung von Alma-Ata prüfen.
- Weitere Anlaufstellen sind Bundesstiftung Aufarbeitung, bpb, Bundesarchiv und institutionelle Mediensammlungen.

Beschaffe eigenständig geeignete historische Fotos, Ausschnitte, Dokumente und geografisch korrekte Karten. Ziel sind etwa 20–30 unterschiedliche, inhaltlich sinnvolle Motive. Für jedes verwendete Asset Quelle, Datum, Urheber, Lizenz, erforderliche Nennung und Verwendung prüfen und dokumentieren. Nur Material mit für die jeweilige Verwendung geklärten Rechten einsetzen. Öffentliches Repo und öffentliche Workflow-Artefakte berücksichtigen. Keine fingierten Archivbilder. Bei fehlendem Original eine klar erkennbare eigene Grafik verwenden. Vorhandene Musik ist keine Bestätigung der Veröffentlichungsrechte. Offene Rechte ausdrücklich benennen. Keine weiteren privaten Dateien hochladen.

## Schnitt und Design

Erst die endgültige Erzählspur produzieren, dann Wortzeiten ermitteln und die Bildfolge daran gestalten. Verwende die neun Regeln aus docs/ANALYSE.md als Ausgangspunkt. Die Hauptschnitte folgen Schlüsselwörtern und Bedeutungswechseln. Innerhalb einer Einstellung etwa alle zwei Beats ein gezielter Akzent, sofern sinnvoll. Erst im Finale ein echter Motivwechsel pro Schlag. Keine künstliche Steigerung durch einen erfundenen Drop.

- Durchgehende Kamerabewegungen über mehrere Schläge. Harte Schnitte direkt in bereits komponierte Bilder. Match Cuts über Blickrichtung, Konturen, Kremlstern, Bildschirmrahmen oder Dokumentlinien. Silhouette und passendes Porträt exakt ausrichten.
- Keine wiederholten Slide-ins, zurückspringenden Schriften, zyklischen Zoomstufen, künstlichen Wellenformen oder Positionsarrays. Kein Glitch auf jedem Beat. Glitches nur gezielt bis etwa 0,2 Sekunden. Kein Stroboskop.
- Schwarz, dunkles Weinrot, kräftiges Rot, sparsam Archivweiß. Individuelles Duotone-Grading mit lesbaren Gesichtern. Feines Korn, Raster, Papier und dezente Schraffur gezielt variieren. Freigestellte Personen vor großer Schrift. Bei flackernden Masken lieber sauberes Vollbild.
- Deutsche Hauptbegriffe, kyrillische Hintergrundtypografie mit geprüften Glyphen. Lange Texte sinnvoll umbrechen. Große Schlagworte ergänzen den Sprecher. Bei Untertiteln sichere Lesbarkeit und Abstand zur TikTok-Oberfläche prüfen. Kein Logo-Intro, keine eingebrannten schwarzen Balken.
- 1920 × 1080, horizontal, 60 FPS. Matryoshka II ab ca. 0,058 s, ungefähr 145,02 BPM, 144 Beats. Berechne Zeitpunkte absolut aus der WAV, keine Rundung auf pauschal 25 Frames pro Beat. Offset genau einmal berücksichtigen. Schreibe eine wiederverwendbare Beat-Map.
- Musik in Originalgeschwindigkeit. Pegel nach tatsächlicher Sprachverständlichkeit abstimmen, bei Bedarf sanft absenken. Pausen und Schluss dürfen musikalisch präsenter sein. Keine digitale Übersteuerung und kein abrupter Audioabriss.

## Umsetzung und Abnahme

Ersetze das Einzellayout durch eine editierbare Szenenliste mit Quellzeit, Dauer, Bildfokus, Typografie, Wort- und Beat-Markern. Erhalte den bisherigen Rede- und Medienimport. Unterstütze schrittweise Rede, gemischte Medien, Dokumentation und manuellen Schnitt. Die fertige Pilotfolge hat Priorität. Dokumentiere die zwei Sprachformate dauerhaft in CLAUDE.md und erhalte die vorhandenen Medienhinweise.

Arbeite selbstständig bis zur bestmöglichen fertigen Fassung. Verwende zunächst Einzelbilder, Kontaktbögen und kurze Proberender mit Ton. Prüfe Schnitte direkt davor und danach sowie auf Handygröße. Korrigiere Motivwiederholungen, abgeschnittene Buchstaben, fehlerhafte Masken, Aussprache, falsche Zuordnungen und Asynchronität. Prüfe anschließend npm ci, Tests und den vollständigen Render. Verwende vorhandene Standard-Runner oder rendere lokal. Erhalte workflow_dispatch, stelle sicher, dass die Pilotkomposition statt der Schallplatten-Demo ausgewählt wird. Verifiziere die finale Datei mit ffprobe sowie durch Bild- und Tonkontrolle. Keine unbestätigten Erfolgsmeldungen.

Liefere MP4 mit deutscher Erzählung und Musik, Sprechertext, Stimmenprofil, Zeitleiste, Quellenliste, Mediennachweise, Kontaktbogen, Titel und kurze deutsche TikTok-Beschreibung mit maximal fünf Hashtags. Nenne Branch, Commit, tatsächlichen Renderstatus, Downloadmöglichkeit und offene Punkte. Nur bei einer echten Blockade gezielt nachfragen. Beginne jetzt mit der Produktion.