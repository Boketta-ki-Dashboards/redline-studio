# Produktionsprüfung · Folge 013

**Als die Stasi ihre Geheimnisse verlor** · 29. Dezember 2026 · REDLINE STORY

[Aufnahme und Zeitmarken](https://github.com/Boketta-ki-Dashboards/redline-studio/actions/runs/52424385246) und [finaler Render](https://github.com/Boketta-ki-Dashboards/redline-studio/actions/runs/52424888732) erfolgreich. Der Render verwendete die gespeicherte Aufnahme. Es gab eine Sprachgenerierung und einen vollständigen Videorender. Der ausgelieferte Film stammt aus Commit 333c8e0. Folge 012 blieb unverändert.

## Fertige Datei

| Prüfung | Ergebnis |
|---|---|
| MP4, H.264, 1920 × 1080 | 2700 Bilder bei 60 fps, exakt 45,000 s |
| Ton | AAC, Stereo, 48 kHz, exakt 45,000 s |
| Geschichte | 2557 Bilder bis 42,617 s, letztes Erzählwort bei 41,02 s |
| Logo mit roter Linie und festem Satz | 143 Bilder, 2,383 s, „Folgt Redline für mehr!“ vollständig |
| Pegel | −13,3 LUFS integriert, Spitzenpegel −0,8 dBFS |
| Szenen | 18 Szenen, 17 von 17 Wechseln im Bild erkannt, keine schwarzen Frames |
| Einstieg | Erstes Wort ab 0,10 s, längste Zeit ohne Wechsel 1,48 s |
| Titelbild | 1080 × 1920, Profilansicht mit kurzer und langer Aufrufzahl geprüft |
| Caption | 1663 Zeichen, fünf Hashtags, Quellen und KI-Stimme genannt |

## Bild und Schrift

[Der Kontaktbogen aus dem MP4](KONTAKTBOGEN.jpg) zeigt die Einstellungen und das Outro. Auch den Einstieg in Viertelsekundenabständen geprüft. Die Dresdner Akte eröffnet und schließt die Geschichte. Die Jahreszahl ist sofort sichtbar. Keine abgeschnittenen Schlagzeilen oder dekorativen Unterstreichungen in den geprüften Bildern. Beim Lesesaal ist die Illustration als Symbolbild von 1985 erkennbar. Der gesetzliche Wortlaut steht im gekennzeichneten Neusatz. [Quellen](QUELLEN.md) und [Bildlizenzen](MEDIEN.md) enthalten die Belege.

Der Claude-Stand 3d9bf5f und der Codex-Stand haben identische Schriftpakete, Vorschubwerte und Satzberechnung. Die Versalien sind Sofia Sans Extra Condensed 900 mit −0,012 em Laufweite und den originalen Grundlinienabständen. Die Blockposition wird für die Szene festgelegt. Eine gemeinsame linke Kante und Platz für die Beatspitze ersetzen freie Einzelpositionen. Die aus Größe und Standzeit berechneten Flächen ergeben 77,45 % Cremeweiß, 13,90 % Gelb und 8,65 % Rot. Dies ist eine Messung des Satzes, keine Farbanalyse der Fotos.

## Beat und Ton

Die Autokorrelation der bereitgestellten WAV über 128 Beats ergab 145,017 BPM. Die ursprüngliche Konfiguration mit 145,02 BPM, 413,736 ms pro Schlag und 57,6 ms Anschnitt bleibt bestehen. Der Bildpuls startet zwei Frames vor dem musikalischen Schlag. Standardhub für Text 3,6 %, Bild 1,4 %, Faktor 1,35 auf der Takteins.

Für die Messung der sichtbaren Schriftbreite wurden die MP4-Bilder auf 960 × 540 verkleinert. Das 99. Perzentil der x-Position heller Pixel in der ersten Zeile dient als Breitenmaß. Schnitte und Textwechsel im Messfenster wurden ausgeschlossen. Bei allen 82 isoliert messbaren Impulsen lag das Maximum auf dem vorgesehenen Frame. Der gemessene Median gegenüber dem vorhergehenden Bild betrug 3,56 % auf gewöhnlichen Schlägen und 4,79 % auf der Eins.

Der Vergleich der fertigen AAC-Spur mit der WAV-Mischung in sechs Zeitfenstern einschließlich Outro ergab jeweils 0,0 ms Versatz. Beide Einzelspuren laufen durch den gemeinsamen Limiter mit 4 ms Vorlaufpuffer. Die Stereodifferenz der Musik stimmte auch im Outro mit der Musikspur überein. Originaler Musikbeginn, Sprachabsenkung und Fade blieben erhalten.

Die automatische deutsche Spracherkennung bestätigte alle sieben Erzählsätze einschließlich Daten und Zahl sowohl im Take als auch in der MP4. Der Logo-Satz wurde auf der separaten Sprachspur erkannt. Der Abgleich mit der fertigen MP4 nach Abzug der Musik ergab für diesen Satz eine Korrelation von 0,985 mit der bearbeiteten Sprachspur. Die Tonkontrolle erfolgte messtechnisch und per Spracherkennung.

## Redaktion und Wiederverwendung

Für das feste Zeitfenster wurden Formulierungen gekürzt, darunter „lange undenkbar“ und „was in ihrer Akte stand“. Modell, Stimme und Sprechtempo sind unverändert. Zwischen den sieben Sätzen wurden nur die Pausen angepasst. Den Jahrestagseinstieg und das feste Gesamtzeitfenster aktiviert ausschließlich die entsprechende Episodenvorgabe.

Die zentralen Regeln stehen in [CINEMATIC.md](https://github.com/Boketta-ki-Dashboards/redline-studio/blob/codex/produktion-elevenlabs/docs/CINEMATIC.md). Die automatischen Prüfungen mit npm test und neun Offline-Tests des Sprachlaufs sind bestanden. Die Rohaufnahme und Wortmarken liegen in der Folge. Für einen erneuten Render reicht npm run folge -- 13 ohne kostenpflichtige Vertonung.

SHA-256 der ausgelieferten MP4

`d5c92eb088f434e9b4384d6dcc544551148a68f9c323954b0c820997f3de3d48`
