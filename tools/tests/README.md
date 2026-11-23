# Logik-Tests (ohne Browser)

Kleine Testskripte für die Logik, die sich ohne echten Browser prüfen lässt. Sie laden die
Dateien aus `js/` in eine nachgebaute Umgebung (`vm`) und schreiben ihr Ergebnis in eine
Textdatei – erwartete Werte stehen jeweils in Klammern daneben.

Node ist nicht installiert; die Skripte laufen mit dem Electron von VS Code:

```bash
ELECTRON_RUN_AS_NODE=1 "/c/Users/<Name>/AppData/Local/Programs/Microsoft VS Code/Code.exe" \
  tools/tests/test_fill.js "<Pfad zum Repo>" "<Ausgabe>.txt"
```

| Skript | prüft |
|---|---|
| `test_syntax.js` | dass die wichtigsten `js/`-Dateien sich übersetzen lassen |
| `test_fill.js` | Nachtragen / Aufräumen von Routinen und Terminen in Plänen (`routines.js addToPlan`) |
| `test_cat.js` | Routine-Kategorien, Freizeit, „x-mal pro Woche“, Zettel im Wochenplan |
| `test_hist.js` | Verlauf und Serie der Routinen |
| `test_fsys.js` | lokaler Speicher-Anbieter inkl. Konfliktschutz (Version + Inhalts-Hash) |
| `test_dropbox.js` | Dropbox-Anbieter gegen ein nachgebautes Dropbox (Anmeldung mit PKCE, Dateien, Konflikt per Revision, gemerkte Dateien, Token-Erneuerung, Umlaute) |
| `test_ink.js` | Freihand: Umriss mit Druck, weniger Punkte, Rahmen, Striche zusammenfassen, Verankern, Radieren, Speichern (`ink.js`) |
| `test_queue.js` | eine Schreibaktion pro Datei zur Zeit (`project.js writeText`) |
| `test_touch.js` | Finger-Gesten (`touch.js`) |
| `test_rotate.js` | Drehen: Einrasten, Speichern, zwei Finger auf dem Bild |
| `test_symbol.js` | Emoji-Notes (Erkennung, Drehen) |
| `test_totask.js` | „Zu Tasks machen (mit Notes darunter)“ |
| `test_todiary.js` | „Ins Tagebuch übernehmen“: Gruppen mit Inhalt, Lesereihenfolge, Listen mit Kästchen, Bilder, Menü (`diary.js copyNotes`) |
| `test_read.js` | leere / unvollständige Map-Dateien werden neu gelesen, nie als leere Map geöffnet (`project.js readDoc`) |
| `test_carry.js` | Übertrag: nur lose Einträge von Aufgabenlisten, keine Notes, keine Termine (`templates.js collectUnfinished`) |
| `test_lists.js` | Listen *Overdue* / *Open tasks*: nur Haupttasks, Horizont, Sortierung, Nachführen, vergangene Pläne bleiben (`tasklists.js`) |
| `test_assets.js` | Datei in `Assets/` ablegen: dieselbe Datei wird wiederverwendet, keine Kopie „(2)“ (`files.js store`) |
| `test_assetclean.js` | Aufnahmen mitlöschen / Assets aufräumen: was als benutzt zählt (offene Map, andere Maps, Konfliktkopien, Tagebücher, Groß-/Kleinschreibung), noch benutzte Dateien bleiben, `Ctrl+Z` schreibt die Datei zurück, unlesbare Map → behalten (`files.js references`, `deleteFilesOf`, `restoreTrashed`) |
| `test_audio.js` | Audio-Notizen: welche Dateinotizen abspielen, Zeitanzeige, Dateiname einer Aufnahme, Länge bleibt beim Speichern erhalten (`audio.js`) |
| `test_crop.js` | Bilder zuschneiden: Rahmen ziehen / verschieben, Seitenverhältnisse, Lage der Note nach dem Zuschneiden (auch gedreht) (`images.js cropBox`, `ratioFrame`, `croppedFrame`) |
| `test_copies.js` | Konfliktkopien erkennen (pCloud, Dropbox, MindMapper) und an die Map hängen (`project.js copyOf`) |
| `test_revert.js` | Datei auf einen älteren Stand zurückgesetzt (Sync-Programm): fragen statt still laden (`storage.js checkFile`, Konfliktdialog) |
| `test_apptroutines.js` | Overview *Appointments*: Routinen mit Uhrzeit mit ihren Terminen der nächsten 7 Tage, Nice-to-have blass, nicht unter *By deadline* (`overview.js routineDates`) |
| `test_adopt.js` | Lose Kopie der offenen Map wieder mit ihrer Datei verbinden (gleicher Name, gemeinsame Notes; laden / fragen / behalten) (`project.js adoptOpenMap`) |
| `test_checks.js` | Kästchen in Tasks / Outlines: Zähler, Speichern und Lesen, zurück zum Stichpunkt, Markdown, Typwechsel Task ↔ To-do (`state.js MM.outline`) |
| `test_lock.js` | Start ohne verbundenen Ordner: Sperre, Verbinden (auch wenn das OK spät kommt), anderen Ordner wählen, ohne Ordner weiter, roter Balken; erster Start ohne Ordner (`project.js showLock`, `renderBar`) |
| `test_board.js` | Wochen-Board: Spalten (Backlog / To-Do / Doing / Done), Zeilen nach Tags (erster passender, Untertask erbt von der Haupttask), Projekt bleibt im Backlog, „aus KW …“, „✂ nicht zerlegt“, Soll = Workload der Woche, verfügbar, feste Zeit, kommende / vergangene Woche (`board.js compute`); Karte verschieben: Woche, Status, 100 %, Erledigt-Datum, wieder offen (`applyMove`); Chip ▦ KW in der Map |

Einige Skripte rechnen mit dem heutigen Datum (Wochenpläne im Oktober/November 2026);
liegen die Testdaten in der Vergangenheit, Daten im Skript anpassen.
