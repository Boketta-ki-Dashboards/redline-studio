# Redline Studio · Medien für die Produktion

Alle drei Referenzvideos und die vollständige Musik liegen im Repository. Keine Chat-Anhänge anfordern. Bei einem frischen Checkout zuerst npm ci ausführen. Alternativ genügt node scripts/restore-audio.mjs ohne weitere Abhängigkeiten. Der Befehl setzt assets/audio/parts/wav.00 und wav.01 verlustfrei zusammen und prüft SHA-256. Die generierte WAV bleibt lokal und wird bei GitHub Actions ebenfalls aus den Teilen erzeugt.

- assets/audio/matryoshka-ii.wav ist der Originaltrack von drenchrome. Stereo, PCM 16 Bit, 44.100 Hz. Erste deutliche Transiente bei ungefähr 0,058 s, ca. 145,02 BPM. Das Beat-Raster an der WAV prüfen. Für prepare.py in job.json "useOriginalTrack": true und gewünschten "offset" in Sekunden setzen.
- assets/references/beckenbauer.mp4 ist die Hauptreferenz für historische Montage (@the_eye). Der Ausschnitt beginnt bei 4,20 s der Bildschirmaufnahme.
- assets/references/merz-lawrow.mp4 dient als Referenz für Reden und Typografie (@paragraf_263).
- assets/references/redline-v1.mp4 ist der stumme Gegenentwurf. Die repetitiven Positionswechsel und Animationsneustarts vermeiden.

Beide TikTok-Referenzen sind auf den 16:9-Bildbereich zugeschnitten. Die eingeblendeten TikTok-Buttons ignorieren. Nur den Stil analysieren, keine fremden Szenen oder Logos für die Produktion übernehmen. Die Verfügbarkeit der Dateien ist keine Lizenz für eine Veröffentlichung. Keine weiteren Rohaufnahmen oder privaten Dateien einchecken. Diese Medienanleitung bei der Weiterentwicklung erhalten.
