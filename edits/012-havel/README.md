# Folge 012 · Vergleichsschnitt

`npm run vergleich -- 12` erzeugt eine getrennte Arbeitskopie in `out/vergleich/012-havel`. Als Basis dienen die [Codex-Fassung](../../episodes/012-havel/) mit ihren 61 Wortzeiten und das vorhandene Originalaudio. Der Vergleich übernimmt ausschließlich visuelle Daten aus diesem Ordner. Er spricht keinen Text neu ein. Die alte Schnittliste, das Originalcover und beide Produktionsbranches bleiben getrennt.

Die Bildregie orientiert sich am [Kontaktbogen und Schnittplan der Claude-Fassung](https://github.com/Boketta-ki-Dashboards/redline-studio/tree/bb102e554fd3d08c84c6675aee3632a2c1c8b263/episodes/012-havel). Die dokumentarischen Bilder zeigen reale Aufnahmen. Das Gitter ist eine symbolische Vordergrundebene. Das Porträt von 1990 bleibt in beiden Einstellungen an derselben Stelle. Die Öffnung des Gitters macht den Amtswechsel ablesbar. Der spätere Wechsel von der Menge zum Flugblatt zeigt, wie die Demonstrierenden den Generalstreik vorbereiteten. Das Wahlprotokoll beantwortet die Frage nach der Abstimmung. Am Ende steht dasselbe Gesicht frei vor der Kundgebung.

## Ergänzende Bildquellen

Die [ursprünglichen Belege](../../episodes/012-havel/MEDIEN.md) gelten weiterhin. Die folgenden vier bearbeiteten Bilder und die Kartengeometrie stammen aus der genannten Claude-Fassung. Auch die neuen Ausschnitte und die farbliche Bearbeitung stehen jeweils unter der Lizenz der Vorlage. Alle Angaben stehen zusätzlich in [media.json](media.json).

| Datei | Gegenstand | Urheber | Lizenz |
|---|---|---|---|
| [dissident](https://commons.wikimedia.org/wiki/File:Vaclav_Havel_1989.jpg) | Václav Havel 1989 | Jaroslav Krejčí | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [menge](https://commons.wikimedia.org/wiki/File:1989_November_Prague_Velvet_Revolution_protester_crowd_fingers_in_air_general_shot.jpg) | Kundgebung in Prag, November 1989 | Robbie Ian Morrison | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [masse](https://commons.wikimedia.org/wiki/File:1989_November_Prague_Velvet_Revolution_protest_crowd.jpg) | Menschenmenge in Prag, November 1989 | Robbie Ian Morrison | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [flugblatt](https://commons.wikimedia.org/wiki/File:Samet-vyzva-obcanske-forum.jpg) | Aufruf des Bürgerforums vom 22. November 1989 | Alpatron | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

Karte der Tschechoslowakei bis 1992 nach [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/), gemeinfrei. Das Dokument im Schlussabschnitt ist ein gekennzeichneter Neusatz der [Wahlverkündung](https://www.psp.cz/eknih/1986fs/slsn/stenprot/021schuz/s021001.htm).

## Geprüfte Vergleichsfassung

[Sechs Bildpaare](vergleich.jpg) zeigen links die bisherige Codex-Fassung und rechts den neuen Schnitt zum gleichen Zeitpunkt. [Kontaktbogen](kontaktbogen.jpg) und [Titelbild](cover.png) gehören zur neuen Fassung. Der Film und das Cover wurden lokal gerendert. Das bisherige Veröffentlichungspaket bleibt unter dem ursprünglichen Namen bestehen.

| Merkmal | Ergebnis |
|---|---|
| Bild | 1920 × 1080 bei 60 Bildern pro Sekunde, alle 1.961 Bilder vorhanden |
| Laufzeit der MP4 | 32,704 s mit 30,20 s Information und 2,48 s Markenoutro, einschließlich AAC-Auslauf |
| Montage | 16 Szenen, 8 Szenentypen, 15 von 15 Bildwechseln nachgewiesen |
| Schlagzeilenfläche nach Anzeigedauer | 80,8 % Cremeweiß, 10,5 % Signalgelb und 8,7 % Signalrot |
| Effekte | Ein Übergang mit Bildversatz auf der Aufnahme der Demonstration, keine dekorativen Unterstreichungen |
| Ton | −12,9 LUFS, Spitzenpegel −0,9 dBFS, 0,0 ms Versatz zur Mischung |
| Kontinuität | Kein Schwarzbild, keine ausgelassenen Frames, längster gemessener Stillstand 9 Frames |
| Cover | 1080 × 1920, Titel, Gesicht und Markenblock im Profilzuschnitt kontrolliert |

Der SHA-256-Vergleich der extrahierten AAC-Daten ergab dieselbe Tonspur wie in der bisherigen Codex-MP4. Die 61 Wortzeiten, der Sprecher-Take und das Beat-Raster sind bytegleich. Die Kontrolle umfasst die automatischen Dateimessungen und die Sichtprüfung ausgewählter Einzelbilder einschließlich der ersten fünf Sekunden sowie des Logos am Ende.
