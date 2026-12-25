# Redline Studio

Eigenständiges Remotion-Projekt für 1920 × 1080 bei 60 fps. 145 BPM, erster Schlag auf Frame 0. Die Medien liegen in assets. Hinweise zur Nutzung stehen in CLAUDE.md.

## Dokumentationsfolge

Jede Folge liegt in episodes/<nummer>-<kurzname>. Einmal `pip install numpy`, dann:

```bash
npm run folge -- 2
```

Das baut Ton, Film, Titelbild und Beschreibung, prüft die fertige Datei und legt alles für den Upload in out/redline-002-juliane-koepcke ab. Ohne Nummer wird die neueste Folge genommen. Einzelne Schritte gehen mit `npm run folge -- 2 --nur=cover,paket`. Bearbeitet wird scenes.json, die Marken erklärt CLAUDE.md. Wie eine Folge erzählt wird, steht in docs/WATCHTIME.md.

Es gibt drei Längen: short (30 s), story (45 s) und doku (60 s), jeweils plus Markenoutro. Gewählt wird in episodes/<folge>/stil.json, die Werte stehen in config/formate.json. Dort lassen sich auch gelber Akzent und rote Linie ein- und ausschalten.

## Mac

Node 22+, Python 3.10+, FFmpeg und Git installieren. Im Projektordner einmal npm ci und npm test ausführen. Für die stumme Schallplatten-Demo genügt npm run render. Das Ergebnis liegt unter out/redline.mp4.


## Folge erstellen

1. Ordner input erstellen, dort nur die aktuelle Folge ablegen. Optional matryoshka.wav oder matryoshka.mp3 mit passendem Nutzungsrecht dazugeben. offset in Sekunden markiert den ersten verwendeten Beat. Für die hinterlegte WAV in job.json "useOriginalTrack" auf true setzen. Ohne Auswahl bleibt nur der O-Ton oder Stille.
2. python3 prepare.py ausführen. Danach optional npm run studio für die Vorschau.
3. npm run render ausführen. Den nächsten Schnitt wieder bei Schritt 1 beginnen.

### Rede

Eine einzelne rede.mp4 mit Ton genügt. Die Automatik nimmt das längste zusammenhängende Stück bis ca. 30 Sekunden zwischen erkannten Pausen oder Dateigrenzen. Sie bewertet keine Aussagen. Bei durchgehender Rede die Zeiten explizit setzen. Die Bildausschnitte wechseln auf dem Beat, der O-Ton bleibt durchgehend. Vor Veröffentlichung Anfang, Ende, Kontext und Quelle prüfen.

Optional input/job.json

```json
{"start":4.3,"end":21.5,"label":"O-TON","source":"Name / Ort / Datum","focus":"65% center","offset":0}
```

Statt start und end ist seconds als Ziellänge möglich. Optional nach der Vorbereitung pip install faster-whisper und python3 captions.py ausführen. Modell small wird heruntergeladen. Die Transkription erfolgt in der Originalsprache. Text und Zeitmarken in src/cut.json kontrollieren. Kein automatischer Faktencheck.

### Bilder und Videos

01.jpg, 02.mp4, 03.png usw. in alphabetischer Reihenfolge ablegen. Videos sind stumm und beginnen bei jeder Wiederholung vorne. Für andere Ausschnitte vorher trimmen. Die folgenden Felder in input/job.json sind optional.

```json
{"mode":"mix","message":"DEIN THEMA","label":"АРХИВ","source":"Quelle / Datum","beats":72,"step":1,"hold":4,"offset":0}
```

step gibt die Anzahl Beats pro Motiv vor, hold die Anzahl pro Text. Bei 72 Beats läuft die Folge knapp 30 Sekunden. Für wechselnde Schlagworte statt message ein Feld "lines" mit einer Liste kurzer Texte eintragen. Texte und Medien wiederholen sich zyklisch. Bei einer einzelnen Videodatei mode auf mix setzen. Der Text wird nicht automatisch aus Bildern generiert.

## Actions

Nur zur Veröffentlichung bestimmte Dateien im Ordner episode committen. Actions → Redline → Run workflow. Für eine Dokumentationsfolge die Nummer eintragen, zum Beispiel 2. Das Artefakt redline-<folge> enthält alles für den Upload, kontrolle-<folge> die Prüfung. Optional bei einer Rede captions aktivieren, das MP4 liegt dann im Artefakt redline. Ein leeres episode rendert die stumme Demo. Für öffentliche Repos alle Eingaben, Logs und Ergebnisse als öffentlich behandeln. Die Tonspur kann separat beim Upload ergänzt werden. Keine weiteren privaten Medien oder Zugangsdaten ins Repo übernehmen.
