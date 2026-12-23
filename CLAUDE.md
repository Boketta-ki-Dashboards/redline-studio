# Redline Studio · Medien für die Produktion

Alle drei Referenzvideos und die vollständige Musik liegen im Repository. Keine Chat-Anhänge anfordern. Bei einem frischen Checkout zuerst npm ci ausführen. Alternativ genügt node scripts/restore-audio.mjs ohne weitere Abhängigkeiten. Der Befehl setzt assets/audio/parts/wav.00 und wav.01 verlustfrei zusammen und prüft SHA-256. Die generierte WAV bleibt lokal und wird bei GitHub Actions ebenfalls aus den Teilen erzeugt.

- assets/audio/matryoshka-ii.wav ist der Originaltrack von drenchrome. Stereo, PCM 16 Bit, 44.100 Hz. Erste deutliche Transiente bei ungefähr 0,058 s, ca. 145,02 BPM. Das Beat-Raster an der WAV prüfen. Für prepare.py in job.json "useOriginalTrack": true und gewünschten "offset" in Sekunden setzen.
- assets/references/beckenbauer.mp4 ist die Hauptreferenz für historische Montage (@the_eye). Der Ausschnitt beginnt bei 4,20 s der Bildschirmaufnahme.
- assets/references/merz-lawrow.mp4 dient als Referenz für Reden und Typografie (@paragraf_263).
- assets/references/redline-v1.mp4 ist der stumme Gegenentwurf. Die repetitiven Positionswechsel und Animationsneustarts vermeiden.

Beide TikTok-Referenzen sind auf den 16:9-Bildbereich zugeschnitten. Die eingeblendeten TikTok-Buttons ignorieren. Nur den Stil analysieren, keine fremden Szenen oder Logos für die Produktion übernehmen. Die Verfügbarkeit der Dateien ist keine Lizenz für eine Veröffentlichung. Keine weiteren Rohaufnahmen oder privaten Dateien einchecken. Diese Medienanleitung bei der Weiterentwicklung erhalten.

## Zwei Sprachformate

1. **Dokumentation und Erklärvideo.** Eine einzige deutsche Männerstimme führt durch die ganze Folge. Profil und Voice-ID in voices/erzaehler-doku.json. Kein Adam, auch nicht als Ersatz. Keine Stimme, kein Tempo und kein Branding aus anderen Projekten. Tempo bleibt natürlich, bei Überlänge Text kürzen. O-Töne historischer Personen nicht unter die Erzählung legen. Vorbild ist episodes/001-letzter-tag.
2. **Internationale Rede.** Originalstimme und Originalsprache zusammenhängend erhalten, keine deutsche Stimme darüber. Person rechts, deutsche Übersetzung links in kurzen Sinneinheiten synchron zum Gesagten, lange Aussagen auf mehrere Einblendungen verteilen, Schlüsselwörter dürfen größer sein. Sichtbar sind Name, Funktion zum Redezeitpunkt, Datum, Quelle und der Hinweis „Übersetzung“. Zitat und Einordnung getrennt zeigen, Behauptungen nicht als Fakt ausgeben. Bildausschnitte und Hintergründe wechseln auf dem Beat, Silben und Aussagen werden nicht zerschnitten. Noch nicht als eigener Szenentyp gebaut, bisher über prepare.py.

## Dokumentationsfolge bearbeiten

- episodes/<folge>/scenes.json ist die Schnittliste. Zeitmarken: "w:Panzer" (Wortanfang), "w:die#2" (zweites Vorkommen), "b:132.5" (Beat), "s:12.3" (Sekunde), jeweils mit "+0.1" verschiebbar. cam ist [Fokus x, Fokus y, Zoom] für Anfang und Ende.
- narration/narration.json legt Satzpausen und Beat-Raster fest. media.json enthält Rechte und Grading. Kein Bild ohne vollständigen Nachweis einsetzen.
- Ablauf: npm run folge (Ton, Szenen, Render). Einzelbilder mit npm run bilder. Tests mit npm test.
- Schnittregeln stehen in docs/ANALYSE.md. Der Puls auf jedem Beat, der Ruck alle zwei Beats, schnelle Schnitte und riesige Schrift sind vom Auftraggeber ausdrücklich gewünscht und dürfen nicht abgeschwächt werden. Stärke in src/doc/look.jsx (PULS), "ruhig": true schaltet in einer Szene nur den Ruck ab.
- texts sind Schlagzeilen: size, w und h sind Obergrenzen, die Schrift füllt den Platz selbst. pos o, m oder u. von und bis verweisen auf cues, hinten legt sie hinter die freigestellte Person. cuts schneidet innerhalb einer Szene auf anderen Ausschnitt oder anderes Bild.

## Folgennummer und Titelbild

- Jedes neue Thema ist automatisch die nächste Folge. Der Ordner heißt episodes/<dreistellige Nummer>-<kurzname>, die Nummer ist immer die höchste vorhandene plus eins. Nicht nachfragen. Änderungen an einer bestehenden Folge bekommen keine neue Nummer.
- Zu jeder Folge gehört ohne Aufforderung ein Titelbild, 1080 x 1920 hochkant. cover.json im Folgenordner anlegen (titel als drei kurze Zeilen, bild aus media.json, figur mit x, y, w und band), dann npm run cover. Das Ergebnis ist episodes/<folge>/cover.png.
- Die Vorlage src/doc/Cover.jsx bleibt für die ganze Reihe gleich: freigestelltes Porträt, schräges rotes Band mit „FOLGE n“ aus dem Ordnernamen, Titel über die volle Breite, Logo oben rechts. Gesicht und Mund bleiben frei. Alles Wichtige liegt zwischen y 240 und 1680, damit es im 3:4-Raster des Profils nicht abgeschnitten wird.
- assets/brand/redline-logo.png ist der Thumbnail-Block, der Schriftzug „RED LINE STUDIO“ in Rot auf schwarzem Quadrat. Vom Auftraggeber dauerhaft für alle Titelbilder festgelegt, nicht austauschen. Das R-Zeichen mit der schrägen Linie ist davon unabhängig (z. B. Profilbild) und kommt nicht aufs Titelbild. Der Block gehört auf jedes Titelbild, nicht als Intro in den Film.

## TikTok-Beschreibung

- Gehört zu jeder Folge, in VEROEFFENTLICHUNG.md. Höchstens 4000 Zeichen, genau 5 Hashtags, viele Emojis (mindestens eines pro Punkt), kurze Absätze zum angenehmen Lesen. Erklärt den Inhalt des Videos, endet mit einer Frage und dem Hinweis auf die nächste Folge. KI-Stimme, Musik und Fotoquellen nennen.
