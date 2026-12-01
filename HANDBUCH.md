# MindMapper – Handbuch

MindMapper ist ein Mindmap- und Planungswerkzeug, das komplett im Browser läuft – ohne Installation, ohne Konto, ohne Internet. Dieses Handbuch erklärt die wichtigsten Funktionen. Die Bezeichnungen der Oberfläche sind englisch und stehen hier **fett**.

> Tipp: Über den Knopf **?** oben rechts in der Toolbar öffnest du dieses Handbuch und die Beispiel-Map jederzeit wieder. Das **Beispielprojekt** daneben zeigt die Planung in Aktion: Aufgaben mit Untertasks, eine aufgeblähte und eine überfällige Aufgabe, einen Termin, Routinen und Urlaub. **Speichere es zuerst** mit **File → Save as…** in einen Projektordner – am besten einen leeren Testordner, dann steht in der Übersicht nur das Beispiel. Erst dann zeigt die **Overview** seine Aufgaben, denn sie liest die Maps des Ordners. Die Statusleiste rechnet auch ungespeichert schon mit.

## Vorwort: die Idee

MindMapper ist eine Planungssoftware für Menschen, denen lineare Zeitpläne schwerfallen – Kreative, Forschende, Musikerinnen und Musiker, alle, die lieber in Zusammenhängen denken als in Listen. Ein Kalender verlangt, dass man schon weiß, was wann passiert. Hier fängt man anders an:

- **Gedanken sortieren und Aufgaben ableiten – in einem.** Du legst Notes auf eine freie Fläche, verbindest sie mit Pfeilen, gruppierst sie. Was davon eine Aufgabe ist, bekommt Deadline und Schätzung und taucht von selbst in Tages- und Wochenplänen, in der Übersicht und in der Auslastung auf. Die Mindmap bleibt dabei die Quelle; Pläne und Listen sind nur andere Blicke darauf.
- **Tagebuch an dem Ort, an dem der Tag geplant wurde.** Wer schon immer mal Tagebuch schreiben wollte und sich nie dazu aufraffen konnte: Ein Eintrag ist eine Notiz vom Typ *Diary entry* in der Map des Tages – dort, wo man ohnehin gerade ist. Das Tagebuch sammelt sie als Seiten, mit Linierung, Stickern und Bildern. Dasselbe funktioniert als **Laborbuch**: Seiten lassen sich abschließen und halten dann fest, was an diesem Tag galt.
- **Zeitfresser, aufgeblähte Aufgaben und freie Zeit sehen.** Routinen und Termine ziehen ihre Zeit von der Tageskapazität ab, Projektaufgaben verteilen ihren Restaufwand bis zur Deadline. So sieht man, welche Woche schon voll ist, bevor sie anfängt, welche Aufgabe in Wirklichkeit aus fünf Aufgaben besteht, und wo noch Luft ist.
- **Fast keine Regeln.** Welche Notes du anlegst, wie du sie anordnest, ob eine Map ein Wochenplan, ein Projekt oder ein Brainstorming ist – das entscheidest du. Vorlagen und Automatik helfen, zwingen aber nichts auf. Alles sind lesbare Dateien in deinem Ordner, ohne Konto und ohne Cloud. Wer PC und Handy verbinden will, legt den Ordner in einen Cloud-Dienst seiner Wahl – MindMapper kommt mit den Sync-Programmen zurecht (Kapitel 1).

---

## 1. Starten und Speichern

- **Starten:** `index.html` doppelklicken. Empfohlen sind **Edge** oder **Chrome** – nur dort kann MindMapper direkt in Dateien und Ordner schreiben.
- **Menü File ▾** (ganz links in der Toolbar): **New map…** (mit offenem Projektordner: neue Map im Ordner, sonst eine leere, noch ungespeicherte Map), **Open file…** (`Ctrl+O`), **Save** (`Ctrl+S`), **Save as…** (`Ctrl+Shift+S`) und **Map as PDF / print…** (`Ctrl+P`).
- **Einzelne Map ohne Projektordner** (z. B. in Firefox oder am Handy in der lokalen Version): **Open file…** / **Save** / **Save as…** öffnen und speichern eine Datei `*.mindmap.json`. **Save as…** legt auch eine Kopie einer Projekt-Map als Datei ab, z. B. zum Weitergeben.
- **Als PDF / drucken:** **File ▾ → Map as PDF / print…** oder `Ctrl+P`. Im Dialog wählst du **ganze Map**, **sichtbaren Ausschnitt** oder **markierte Notes**, Papier **A4 / A3** und **Quer-, Hochformat oder automatisch**; auf Wunsch stehen Name der Map und Datum oben. Alles wird **auf eine Seite** verkleinert. Für ein PDF im Druckdialog als Drucker „Als PDF speichern“ wählen. Gedruckt wird immer hell (auch im Darkmode); ein aktiver Filter „ausblenden“ gilt auch für den Druck.
  - **Als Bild in die Zwischenablage (PNG):** Rechtsklick auf eine Note (oder mehrere markierte) → **Copy as picture (PNG)**, oder `Ctrl+Alt+C`. Ist nichts markiert, kommt die ganze Map. Danach mit `Ctrl+V` in E-Mail, Chat, Word, PowerPoint usw. einfügen. Mit dabei sind die Pfeile zwischen den markierten Notes und Zeichnungen, die an ihnen verankert sind (z. B. Freihand auf einem Bild). Auch im Menü **File ▾** und im PDF-Dialog (**📋 Copy as PNG**: dort mit der Wahl ganze Map / sichtbarer Ausschnitt / markierte Notes und auf Wunsch mit Name und Datum oben). Das Bild ist immer hell, auf weißem Grund, in doppelter Auflösung, ohne die **↗**-Knöpfe der Links. Wo der Browser keine Bilder in die Zwischenablage lässt, wird es stattdessen als PNG-Datei gespeichert.
  - **Links im PDF:** Eine **Link**-Note mit Webadresse (`https://…`, `www.…`, `mailto:`) bleibt im PDF anklickbar – die ganze Note ist der Link, und statt nur des Hosts steht die volle Adresse darunter (auch auf Papier lesbar). Bei anderen Notes mit Webadresse unter **Link** ist der **↗**-Knopf anklickbar, Links in Markdown-Notes ebenso. Verweise auf Maps und auf Ordner / Dateien des PCs funktionieren nur in der App.
- **Projektordner (empfohlen):** In der Seitenleiste **Project** → **Open folder…** einen Ordner wählen. Alle Maps darin erscheinen als Liste, Unterordner (z. B. `Weeks/`, `Months/`, `Days/`) werden angezeigt.
  - Maps aus dem Projektordner werden **automatisch gespeichert** (Einstellung „Auto-save project maps into their file“ im Panel rechts, wenn nichts markiert ist).
  - Nach einem Neustart fragt der Browser einmal nach der Erlaubnis: **Reconnect**. Damit du nicht aus Versehen ohne Ordner weiterarbeitest, legt MindMapper dann eine Sperre über die Map: **Ordner „…“ verbinden**. **Verbinden** holt die Erlaubnis und entsperrt, **Anderen Ordner wählen…** öffnet die Ordnerauswahl. **Ohne Ordner weiterarbeiten** geht auch – dann landen Änderungen nur im Browser, und Maps speicherst und öffnest du über **File → Save as…** / **Open file…**. Bis der Ordner verbunden ist, steht unter der Toolbar ein roter Balken mit **Verbinden**. Ist noch kein Ordner gewählt (erster Start, oder der Browser hat ihn vergessen), fragt dieselbe Sperre **Projektordner wählen**: **Ordner wählen…** oder **Erst einmal ohne Ordner ausprobieren** – dann sagt der Balken „Kein Projektordner“ und bietet **Ordner wählen…** an. Eine Map, die du als einzelne Datei geöffnet hast (**Open file…**), wird in diese Datei gespeichert; dann steht kein Balken da.
  - **Nur im richtigen Browserfenster:** In eingebetteten Fenstern – z. B. der Vorschau in VS Code – lässt der Browser keine Ordnerauswahl zu. Sie bricht dort sofort ab, und die Freigabe, die du Edge oder Chrome für deinen Ordner gegeben hast, gilt dort auch nicht. MindMapper sagt das dann rot im Dialog; öffne es in so einem Fall direkt in Edge oder Chrome.
- **Rein lokal:** Diese Version (`index.html`) baut **keine Verbindung nach außen** auf – der Browser blockiert sie (Content-Security-Policy im Kopf von `index.html`). Sie hat keine Cloud-Anbindung und spricht mit keinem Server, und Bilder aus dem Netz (Markdown `![…](https://…)`) werden nicht geladen; Links öffnest du weiterhin per Klick in einem neuen Tab. Wer seine Maps lieber direkt in der eigenen Dropbox hat, nimmt die **Version mit Dropbox** (`cloud.html`, siehe unten) – du wählst also selbst, welche der beiden Versionen du öffnest.
- **Version mit Dropbox** (`cloud.html`, z. B. `https://tizian91.github.io/MindMapper/cloud.html`): dieselbe App, aber sie darf zusätzlich mit Dropbox sprechen – und nur mit Dropbox (eigene Content-Security-Policy). Sie lässt sich als eigene App installieren („MindMapper ☁“).
  - **Verbinden:** Seitenleiste **Project** → **Mit Dropbox verbinden…**. Dropbox fragt nach deiner Anmeldung und ob MindMapper zugreifen darf; danach wählst du einen Ordner oder legst einen an (z. B. `Planung`). Auf jedem Gerät meldest du dich einmal an, danach bleibt die Anmeldung in diesem Browser.
  - **Was MindMapper sieht:** nur seinen eigenen Ordner in deiner Dropbox, `Apps/<Name der App>/` – nichts anderes aus deinem Konto. Die Anmeldung liegt nur in deinem Browser; es gibt keinen Server dazwischen. Jede Person meldet sich mit ihrer eigenen Dropbox an und sieht nur ihre eigenen Maps; auch der Entwickler sieht nichts davon.
  - **Kein Sync-Programm, keine Konfliktkopien:** MindMapper schreibt selbst in deine Dropbox, etwa eine Sekunde nach der letzten Änderung. Bei jedem Schreiben prüft Dropbox, ob die Datei noch den Stand hat, den MindMapper gelesen hat. Wurde sie inzwischen auf einem anderen Gerät geändert, wird sie nicht überschrieben – es greift der **Schutz vor Überschreiben** (siehe unten). Das Häkchen „Folder is synced“ gibt es hier nicht; es wird nicht gebraucht.
  - **Schnell auch am Handy:** Gelesene Dateien merkt sich der Browser. Beim nächsten Start lädt MindMapper nur die Dateien neu herunter, die sich in Dropbox geändert haben.
  - **Internet nötig:** Ohne Verbindung kann nicht gespeichert werden; MindMapper meldet „Dropbox ist nicht erreichbar“. Die offene Map bleibt in der Sicherung im Browser. Ist der Ordner beim Start nicht erreichbar, erscheint die Sperre **Ordner „Dropbox · …“ verbinden** – **Verbinden** versucht es erneut.
  - **Ordner wechseln, trennen:** **…** neben dem Ordnernamen: **Dropbox-Ordner wählen…**, **Lokalen Ordner öffnen…** (es ist immer nur einer von beiden offen) und **Dropbox trennen…** – dann vergisst der Browser Anmeldung, Ordner und die gemerkten Dateien; deine Maps bleiben in der Dropbox. Den Zugriff ganz entziehen kannst du auf dropbox.com unter **Einstellungen → Verbundene Apps**.
  - **Vorhandene Maps umziehen:** Den bisherigen Projektordner mit allem darin (Unterordner, `Assets/`, `Diaries/`, `mindmapper.settings.json`) in den App-Ordner kopieren, z. B. nach `Dropbox/Apps/<Name der App>/Planung` – mit der Dropbox-App am PC oder per Upload auf dropbox.com.
  - **PC mit Dropbox-Programm:** Dort ist der App-Ordner ein normaler Ordner (`Dropbox\Apps\<Name der App>`). Du kannst am PC also auch die lokale Version mit diesem Ordner nutzen, ganz ohne Anmeldung – dann gleicht das Dropbox-Programm ab, und du setzt **Folder is synced**. Ohne Sync-Programm dazwischen und damit ohne Konfliktkopien arbeitest du aber nur mit der Version mit Dropbox.
- **Eigene Kopie – die sicherste Art:** Öffnest du MindMapper über eine Internetadresse (z. B. GitHub Pages), lädt der Browser das Programm jedes Mal frisch vom Server. Wer die Konten dahinter übernähme, könnte dort ein anderes Programm hinstellen. Eine Kopie auf deinem Rechner kann dagegen niemand aus der Ferne austauschen:
  1. Auf GitHub im Repo **Code → Download ZIP**.
  2. Die ZIP-Datei an einen beliebigen Ort entpacken, z. B. `Dokumente/MindMapper`.
  3. Darin `index.html` per Doppelklick in Edge oder Chrome öffnen.

  Der Ordner darf liegen, wo du willst – nur `index.html` bleibt darin neben ihren Unterordnern (`js/`, `css/`, `icons/`), allein funktioniert sie nicht. **Updates** kommen nicht von selbst: Für eine neue Version lädst du die ZIP-Datei erneut herunter und ersetzt den Programmordner. Deine Maps liegen im Projektordner, nicht im Programmordner – an ihnen ändert ein Update nichts.
- **Sicherung im Browser:** Zusätzlich wird die offene Map ständig im Browser zwischengespeichert und beim nächsten Start wiederhergestellt.
- **Arbeiten an zwei Rechnern** (z. B. synchronisierter Ordner): Ist die Datei auf der Platte neuer als die Kopie im Browser, lädt MindMapper die Datei. Hattest du lokal ungespeicherte Änderungen, wirst du gefragt.
- **Schutz vor Überschreiben:** MindMapper merkt sich, in welchem Stand eine Map gelesen wurde. Wurde die Datei inzwischen woanders geändert (anderer Rechner, zweiter Tab, Sync-Programm), wird sie **nicht** einfach überschrieben:
  - **Offene Map:** Beim nächsten Speichern fragt MindMapper, welche Version bleiben soll – deine hier oder die andere in der Datei:
    - **Andere Version behalten:** Die Datei wird geladen, deine Änderungen werden verworfen.
    - **Beide behalten:** Deine Version wird als Kopie daneben gespeichert (z. B. `2026-W44 (Konflikt 2026-10-24 1530).mindmap.json`), das Original bleibt unverändert, du arbeitest in der Kopie weiter.
    - **Meine Version behalten:** Die Datei wird überschrieben, die anderen Änderungen gehen verloren.
  - **Andere Maps** (Mit-Abhaken, Move to map, Carry-over, Overview, Umbenennen) und das **Tagebuch:** Statt zu überschreiben, kommt eine Fehlermeldung. Öffne die Map bzw. das Tagebuch neu und wiederhole den Schritt.
  - **Nichts geht still verloren:** Konnte die offene Map nicht gespeichert werden, fragt MindMapper nach, bevor du eine andere Map öffnest oder den Ordner wechselst – mit dem Hinweis, dass du die Änderungen mit **File → Save as…** sichern kannst. Wählst du denselben Ordner erneut, bleibt die offene Map mit ihrer Datei verbunden.
- **Synchronisierter Ordner** (pCloud, Dropbox, Hessenbox, OneDrive, Nextcloud …): Liegt der Projektordner in einem Ordner, den ein Sync-Programm abgleicht, setze im Panel (nichts markiert) das Häkchen **Folder is synced (pCloud, OneDrive …)**. Es gilt für diesen Ordner auf allen Geräten (gespeichert in `mindmapper.settings.json`).
  - **Seltener schreiben:** Mit dem Häkchen schreibt MindMapper eine Map oder das Tagebuch erst **15 s nach der letzten Änderung** in die Datei (sonst nach gut einer Sekunde). Sync-Programme laden jede Schreibaktion hoch; kommt währenddessen die nächste, legen manche eine Konfliktkopie an. Verlässt du die App, wechselst die Map oder schließt den Tab, wird sofort gespeichert. Verschieben und Zoomen schreiben die Datei nie – nur echte Änderungen. Hat die Datei schon genau diesen Inhalt, wird sie nicht noch einmal geschrieben (z. B. beim Schließen der App, wenn der Browser „Seite verlassen“ zweimal meldet).
  - **Andere Maps gesammelt:** Manches ändert Maps, die gerade nicht offen sind – ein abgehakter 🔁/📌-Eintrag wird auch im anderen Plan und in der Termin-Note abgehakt, eine Aufgabe aus *Overdue* / *Open tasks* in ihrer Map, eine abgeleitete Map folgt ihrer Haupttask, eine Ist-Zeit landet in der Map der Task. Diese Änderungen werden pro Datei **gesammelt** und einmal geschrieben: nach derselben Pause wie oben, spätestens wenn du diese Map öffnest oder die App verlässt. Hakst du fünf Einträge hintereinander ab, wird der Wochenplan also einmal geschrieben, nicht fünfmal. Bis dahin zeigen Overview und Pläne die Änderungen schon an.
  - **Zurückkommen:** Kehrst du zur App zurück (anderes Fenster, Handy entsperrt), prüft MindMapper, ob die offene Map inzwischen woanders geändert wurde. Hast du hier nichts Ungespeichertes, lädt es die neue Version still nach (Meldung „… wurde woanders geändert – neue Version geladen“); sonst greift der Schutz vor Überschreiben.
  - **Gerätewechsel:** Vor dem Wechsel die App verlassen (das speichert), kurz warten, bis das Sync-Programm fertig ist, und auf dem anderen Gerät **⟳** drücken oder zurück ins Fenster gehen. Dieselbe Map auf zwei Geräten innerhalb weniger Sekunden zu bearbeiten, kann kein Sync-Programm sauber auflösen.
  - **Konfliktkopien aufräumen:** Dateien wie `Üben.mindmap [conflicted 2].json` (pCloud), `… (conflicted copy …)` (Dropbox) oder `… (Konflikt 2026-10-25 1228)` (MindMappers *Beide behalten*) erscheinen nicht als eigene Maps, sondern als orangefarbenes **⚠ n** an ihrer Map in der Seitenleiste. Das Menü dahinter zeigt jede Kopie mit Uhrzeit und „gleicher Inhalt“, wenn sie dem Original gleicht: **Kopie öffnen** (nur zum Vergleichen), **Diese Version behalten…** (ersetzt die Map durch die Kopie; bei Plänen werden Routinen und Termine danach nachgetragen; gibt es noch weitere Kopien, fragt MindMapper, ob sie gleich mit gelöscht werden sollen), **Kopie löschen…**, **Die n Kopien mit gleichem Inhalt löschen**, **Alle n Kopien löschen…**. Auch Kopien von Kopien (`Üben.mindmap [conflicted] [conflicted 2].json` – das Sync-Programm hat eine Kopie noch einmal kopiert) hängen an der Map selbst. Eine Kopie ohne Original bleibt eine normale Map.
  - **Zurückgesetzt:** Springt die Datei der offenen Map auf einen Stand zurück, den sie hier schon einmal hatte, lädt MindMapper ihn nicht still, sondern fragt: „… wurde auf einen älteren Stand zurückgesetzt“. Meist hat dann das Sync-Programm deine neuere Version als Konfliktkopie abgelegt (**⚠**) – und legt bei jedem weiteren Speichern womöglich die nächste an. Wähle eine Version, warte, bis das Sync-Programm fertig ist, und räume die Kopien auf, bevor du weiterarbeitest.
  - **Wieder verbunden:** Beim Start lädt MindMapper die zuletzt offene Map aus der Sicherung im Browser und verbindet sie nach **Reconnect** wieder mit ihrer Datei. Gelingt das nicht (am Handy liefert das Sync-Programm die Datei manchmal kurz leer), bliebe sie eine lose Kopie: Änderungen landeten nur im Browser, und das Tagebuch zeigte ihre Einträge doppelt (einmal mit „2026-W44“, einmal mit „2026-W44.mindmap.json“). Darum prüft MindMapper nach dem Verbinden und beim Zurückkehren in die App, ob die offene Map eine Map des Ordners ist (gleicher Dateiname, gemeinsame Notes): Gleicher Inhalt wird still wieder verbunden, sonst wird die Datei geladen – hast du hier Ungespeichertes, fragt MindMapper vorher. Klappt Reconnect beim ersten Tippen nicht, versucht MindMapper es selbst noch einmal und sagt sonst, woran es lag.
  - **Leere Dateien:** Zeigt ein Sync-Programm eine Datei schon an, bevor ihr Inhalt da ist, öffnet MindMapper sie nicht als leere Map, sondern meldet „… ist gerade leer oder unvollständig“. Später noch einmal versuchen.
  - **Am Handy:** Wie gut es klappt, hängt von der App des Sync-Dienstes ab. Chrome auf Android öffnet einen Ordner über die Dateiauswahl des Handys. Manche Apps geben dort einen Ordner nur „offline verfügbar“ heraus (z. B. die pCloud-App) – das ist eher eine Warteschlange für Uploads als ein Ordner: Änderungen kommen oft erst nach Minuten an, Anlegen oder Löschen kann scheitern. Zuverlässiger sind Apps, die einen **echten Ordner im Handyspeicher** in beide Richtungen abgleichen (z. B. FolderSync). Am PC ist ein Sync-Ordner ein ganz normaler Ordner. Am zuverlässigsten am Handy ist die **Version mit Dropbox** – dort ist gar keine Sync-App beteiligt.
  - **Keine Cloud in der lokalen Version:** Bewusst. `index.html` hält keine Zugangsschlüssel zu einem Cloud-Konto und spricht mit keinem Server – den Abgleich macht das Sync-Programm deines Anbieters. Nur die eigene Version mit Dropbox (`cloud.html`) spricht mit Dropbox.

## 2. Grundbedienung

| Aktion | So geht's |
|---|---|
| Note einfügen | Rechtsklick auf die leere Fläche → **Insert**, oder **+ Insert** in der Toolbar – oder per Taste (siehe unten) |
| Text ohne Rahmen setzen | **T Text** in der Toolbar oder `Shift+T`, dann dorthin klicken, wo der Text stehen soll (siehe *Text ohne Rahmen*) |
| Text bearbeiten | Doppelklick, oder `Enter` / `F2` |
| Verbundene Note anlegen | `Tab` (rechts neben der markierten Note; ohne Markierung eine freie Note) |
| Verbinden | Maus über eine Note → blauen Punkt auf eine andere Note ziehen (auf die leere Fläche ziehen = neue Note). Ankerpunkte: drei je Seite, bei großen Notes (breiter oder höher als eine Standard-Task-Note) fünf. Bei gedrehten Bildern und Emoji-Notes drehen die Ankerpunkte mit. |
| Verschieben / Größe | Ziehen; Ecken und Kanten der Markierung ziehen |
| Mehrere markieren | Rahmen aufziehen, oder `Shift` / `Ctrl` + Klick |
| Ansicht verschieben | `Leertaste` + Ziehen oder mittlere Maustaste |
| Zoomen | Mausrad, `+` / `-` oder der Knopf mit der Zoomstufe (z. B. **100% ▾**: hinein, heraus, 100 %); **Fit** bzw. `Shift+1` zeigt alles |
| Kopieren / Einfügen / Duplizieren | `Ctrl+C` / `Ctrl+V` / `Ctrl+D` |
| Rückgängig / Wiederholen | `Ctrl+Z` / `Ctrl+Y` |
| Löschen | `Entf`; bei Tasks auch der Papierkorb an der Unterkante rechts (beim Überfahren / Markieren) |

**Notes per Taste einfügen:** einfach den Buchstaben drücken – ohne `Ctrl`, `Alt` oder `Shift`.

| Taste | Note |
|---|---|
| `N` | Note (einfache Notiz) |
| `T` | Task |
| `L` | To-Do-Liste |
| `G` | Gliederung (Outline) |
| `H` | Überschrift (Heading) |
| `M` | Markdown |
| `C` | Code |

- **Nichts markiert:** Die Note erscheint dort, wo die Maus auf der Map steht (sonst in der Bildmitte).
- **Eine Note markiert:** Die neue Note erscheint rechts daneben und ist mit einem Pfeil verbunden. Eine Task an einer Task wird so gleich zur **Untertask**.
- **Mehrere markiert:** Die Note wird frei eingefügt, ohne Verbindung.
- Danach schreibst du sofort in die neue Note. Solange du in einer Note oder einem Eingabefeld tippst, sind die Buchstaben ganz normaler Text – erst nach `Esc` oder einem Klick daneben fügen sie wieder Notes ein. Im Menü **Insert** stehen die Tasten neben den Typen.

- **Rechtsklick** auf eine Note, eine Verbindung oder die Fläche öffnet ein Menü mit allen passenden Befehlen.
- **Am Handy / Tablet (Finger):**

  | Geste | Wirkung |
  |---|---|
  | Wischen (auch auf einer Note) | Map verschieben – Notes bleiben, wo sie sind |
  | Zwei Finger auseinander / zusammen | Zoomen (um die Stelle zwischen den Fingern) |
  | Antippen | wie ein Klick: markieren, Kästchen abhaken, Chip-Menü öffnen, leere Fläche = Markierung aufheben |
  | Doppeltippen | Text bearbeiten (Tastatur erscheint) |
  | Halten (kurzes Vibrieren) und loslassen | Kontextmenü – wie Rechtsklick |
  | Halten und dann ziehen | Note verschieben; auf der leeren Fläche: Auswahlrahmen |
  | Zwei Finger auf einem markierten Bild / Emoji | drehen und vergrößern / verkleinern |
  | Griffe und blaue Ankerpunkte | wie mit der Maus (Größe ändern, verbinden); an der markierten Note sind sie größer und immer sichtbar. Um jeden Griff liegt ein unsichtbarer, fingergroßer Trefferbereich; ein kleines Emoji oder Bild bekommt einen Mindestrahmen (gestrichelt), damit die Griffe nicht übereinanderliegen. Pfeile lassen sich auch weit herausgezoomt antippen. |

  Auf schmalen Bildschirmen liegt die Seitenleiste **Project** als Schublade über der Map (schließt sich nach dem Öffnen einer Map) und das **Panel** als Blatt am unteren Rand; beide blendest du mit den Knöpfen *Project* / *Panel* ein und aus. Die Toolbar lässt sich seitlich wischen. Die **Overview** füllt am Handy den Bildschirm (auch quer – dort ist ihre Kopfzeile eine wischbare Zeile), die Zeilen sind zweizeilig.
- Das **Panel** zeigt die Eigenschaften der Markierung: Typ, Form, Farben, Details. Ist nichts markiert, stehen dort die Einstellungen.
  - **Schreibhand** (Panel → *Darstellung*): Bei **Rechtshänder** (Standard) liegt das Panel **links** und die Seitenleiste **Project** rechts – so bedienst du das Panel mit der freien Hand, während die rechte den Stift hält. **Linkshänder** spiegelt das: Panel rechts, Project links. Die Leiste eines Blocks wandert mit auf die Seite der freien Hand. Die Knöpfe **Panel** und **Project** stehen in der Toolbar nebeneinander und tauschen mit: Jeder steht auf der Seite, auf der sein Bereich aufgeht. Den Rand zwischen Panel und Map ziehst du in beiden Fällen, um das Panel breiter oder schmaler zu machen.
- **Smart guides** und **Grid** helfen beim Ausrichten. `Alt` beim Ziehen schaltet das Einrasten aus.
- **`Ctrl` beim Ziehen** nimmt alles mit, was unter der Note hängt: Notes, auf die ihre Pfeile zeigen (beliebig tief), bei einer Gruppe deren Inhalt, und verankerte Zeichnungen. `Ctrl` darf auch erst während des Ziehens gedrückt oder losgelassen werden – die Unter-Notes kommen dann dazu bzw. springen zurück.
- Verbindungen: Rechtsklick → **Route** (gerade, Winkel, Kurve), **Line**, **Reverse direction**. Doppelklick auf eine Verbindung = Beschriftung.

## 3. Notiztypen

| Typ | Wofür |
|---|---|
| **Note** | Einfacher Text |
| **Heading** | Überschrift, größer und fett |
| **To-Do** | Abhakbare Liste (`Enter` = neuer Eintrag) |
| **Outline** | Gegliederte Stichpunkte (`Tab` / `Shift+Tab` = ein-/ausrücken, Klick auf den Punkt = zuklappen) |
| **Task** | Aufgabe mit Stichpunkten und immer sichtbaren Details (Status, Priorität, Deadline, Schätzung, Fortschritt). Einzelne Zeilen können **Kästchen** zum Abhaken sein (siehe unten) |
| **Link** | Verweis auf eine andere Map oder eine Webadresse |
| **Code** | Text in Festbreitenschrift |
| **Markdown** | Formatierter Text: Tabellen, Überschriften, Listen, Kästchen, Links, Bilder – geschrieben mit ein paar Zeichen (siehe **Markdown-Zeichen** in Kapitel 16). Wächst mit ihrem Inhalt. Wie ein Tagebuch-Eintrag, nur ohne Tagebuch und Datum |
| **Diary entry** | Tagebuch-Eintrag mit Tag und Uhrzeit, erscheint im gewählten Tagebuch (siehe Kapitel 16) |

**Kästchen in Tasks und Outlines:** Die Zeilen einer Task (und einer Outline) sind normalerweise **Stichpunkte** – für Notizen, Ergebnisse, Fragen. Eine Zeile, die du abhaken willst, machst du bei Bedarf zum **Kästchen**:

- **Beim Schreiben:** die Zeile mit `[] ` beginnen (mit `[x] ` gleich abgehakt).
- **Per Rechtsklick** auf die Zeile → **Zeile als Kästchen**, zurück mit **Zeile als Stichpunkt**.
- **Abhaken:** Klick aufs Kästchen; die Zeile wird durchgestrichen.
- `Enter` in einer Kästchen-Zeile macht die nächste Zeile auch zum Kästchen; `Enter` in einem **leeren** Kästchen macht es wieder zum Stichpunkt. Stichpunkte und Kästchen lassen sich mischen und einrücken wie bisher – z. B. oben Notizen, unten die Kästchen.
- Die Task zeigt einen Zähler **☑ 2/5**. Der **Fortschritt** bleibt davon unberührt – den setzt du weiter selbst (oder er kommt aus den Untertasks). Kästchen sind kleine Teilschritte ohne Frist und Schätzung; braucht ein Schritt eigene Zeit und Frist, mach eine **Untertask** daraus (Pfeil Task → Task).
| **Group** | Rahmen – Notes darin werden mitbewegt |
| **Image** | Bild (einfügen per Drag & Drop oder `Ctrl+V`); auch als **Overlay** über allem |
| **File** | Datennote: eine beliebige Datei (siehe Kapitel 16) |

Den Typ änderst du per Rechtsklick → **Change type** oder im Panel. Wird eine To-do-Liste, Outline oder Task zu **Markdown**, steht ihr Titel danach als Überschrift über ihrer Liste – To-do-Einträge als Kästchen, Outline-Punkte eingerückt.

**Textausrichtung:** Im Panel unter *Style* neben **B** (fett): linksbündig, zentriert, rechtsbündig oder Blocksatz. Sie gilt für den ganzen Text der Note – bei To-do-Listen, Outlines und Tasks auch für die Einträge, nicht nur für den Titel. Beim Umwandeln bekommt die Note die Ausrichtung ihres neuen Typs (eine zentrierte Note wird zur linksbündigen Task); hattest du die Ausrichtung selbst geändert, bleibt deine.

## 4. Details: Status, Priorität, Deadline, Termin, Schätzung, Tags

- Im Panel unter **Details**: **Datum** (Frist oder Termin), **Estimate** (z. B. `1h 30m`, `90m`, `2h`, `1d` = ein Arbeitstag, also so viele Stunden wie unter *Hours / work day* eingestellt; gespeichert wird beim Eintippen der Stundenwert), **Progress** (nur Tasks), **Status**, **Priority**, **Tags**, **Link**.
- **Tags vorschlagen:** Beim Eintippen eines Tags schlägt MindMapper die Tags vor, die es **in allen Maps des Projektordners** schon gibt, mit der Zahl, wie oft jeder vorkommt (`Paper  12×`). So bleibst du bei einem Wort statt bei Synonymen. Die Liste ist nach dem Getippten gefiltert und scrollt, wenn sie lang ist. Ohne Projektordner kommen die Vorschläge nur aus der offenen Map.
- **Deadline oder Termin – nie beides:**
  - **Deadline** = bis wann es fertig sein muss. Die Zeit wird auf die Tage bis dahin verteilt (Projektarbeit).
  - **Scheduled / Termin** = an welchem Tag (optional mit Uhrzeit) es stattfindet, z. B. ein einmaliger Workshop. Die geschätzte Zeit wird wie bei einer Routine von der **Kapazität dieses Tages** abgezogen (📌-Chip).
  - **Ganztägig, auch über mehrere Tage:** Beim Termin das Häkchen **ganztägig** setzen (Panel, oder im Menü des 📌-Chips *All day*), für mehrere Tage zusätzlich **bis** = letzter Tag, z. B. Konferenz 18.–19.11. Eine **Uhrzeit** kannst du trotzdem eintragen: Sie zeigt nur, wann es morgens losgeht (Chip `18. Nov. 08:00 – 19. Nov. · ganztägig`, Plan-Eintrag, Outlook-Titel „(ab 08:00)“), gerechnet wird mit dem ganzen Tag, und im Tagesplan steht der Eintrag unter *Morning*. Diese Tage gelten als **voll belegt**, so wie Urlaub – sie bleiben aber ein **Termin** und stehen weiter in *Appointments*, in den Plänen und in Outlook:
    - keine Projektarbeit an diesen Tagen: die Arbeit für deine Deadlines verteilt sich auf die übrigen Tage, der Puffer sinkt;
    - **Routinen mit festem Tag** (Group meeting am Mittwoch) **entfallen** – sie finden ohne dich statt; **Wochenbudgets** (Studentenbetreuung) wandern auf die übrigen Arbeitstage der Woche;
    - auf der Workload-Seite steht der Tag als belegt: `−8 h 📌`, in der Tageszeile `📌 Konferenz` – genommen werden alle Stunden, die der Tag sonst gehabt hätte, auch Stunden am Wochenende (*Hours / weekend day*); ein Wochenende mit 0 h bekommt nur den 📌-Eintrag;
    - liegt an so einem Tag noch ein anderer Termin, meldet MindMapper einen **Konflikt** (⚠, Statusleiste `📌 conflict`);
    - die **Schätzung** zählt bei ganztägigen Terminen nicht, sie fehlt auch nicht als „without estimate“.
  - Wer eins setzt, löscht das andere.
  - Im Panel gibt es dafür **ein Datumsfeld** mit dem Umschalter **Frist | Termin**. Bei *Termin* kommt die Uhrzeit (*um*) dazu. Steht schon ein Datum drin, wird es beim Umschalten mitgenommen (aus einer Frist wird ein Termin am selben Tag und umgekehrt; die Uhrzeit fällt bei einer Frist weg).
  - **Routinen** haben kein eigenes Datum: Ist eine Wiederholung (*Repeat*) eingestellt, verschwindet das Datumsfeld, und Frist- / Termin-Chips werden nicht angezeigt. Wann es stattfindet, steht in der Regel. Machst du aus einem Termin eine Routine, werden Wochentag, Uhrzeit und Startdatum (*von*) aus dem Termin übernommen, danach ist der Termin weg.
- Die Werte erscheinen als kleine **Chips** unter der Note (Toolbar **Details** blendet sie ein/aus).
- **In Tasks** genügt ein Klick auf einen Chip: Es öffnet sich direkt ein Auswahlmenü (z. B. *Tomorrow*, *Next Monday*, *1h 30m*, *50 %*).
- Status und Fortschritt hängen zusammen: 100 % → *Done*; *Done* → 100 %.

### Status: was bedeutet welcher?

| Status | Bedeutung | In der Planung |
|---|---|---|
| *Open* (offen) | steht an, noch nicht begonnen | zählt als Arbeit |
| *In progress* | du arbeitest daran | zählt als Arbeit (Restaufwand nach Fortschritt) |
| *Blocked* (blockiert) | du würdest weitermachen, aber etwas von außen fehlt: Antwort, Zuarbeit, Material, eine andere Aufgabe | zählt **weiter** als Arbeit – sie muss ja trotzdem bis zur Deadline fertig werden. Im Filter findest du so, wo du nachhaken musst. |
| *Deferred* (zurückgestellt) | kommt irgendwann, aber ein Datum lässt sich noch nicht setzen | **zählt nicht**: keine Auslastung, nicht in den Listen der Pläne, nicht in *By deadline* / Matrix |
| *Done* (erledigt) | fertig | zählt nicht mehr |
| *Dropped* (verworfen) | wird nicht gemacht – die Idee bleibt aber sichtbar | **zählt nicht**, wird aber auch nicht als „geschafft“ gezählt |

- **Zurückstellen** löscht die Deadline (und einen Termin) der Task. Bekommt sie später wieder eine Deadline oder einen Termin, ist sie automatisch wieder *Open*.
- **Verwerfen** lässt alles stehen, wie es war: Deadline, Schätzung, Fortschritt, Tags, Pfeile und abgeleitete Maps. Die Note wird durchgestrichen dargestellt.
- **Untertasks ziehen mit:** Stellst du eine Haupttask zurück oder verwirfst sie, bekommen ihre offenen Untertasks denselben Status – beim Zurückstellen verlieren auch sie ihre Deadline. Das gilt ebenso für die Tasks einer **abgeleiteten Map** (die Map wird im Hintergrund angepasst, aber nur, wenn sich dort wirklich etwas ändert). Erledigte Untertasks bleiben erledigt, von Hand verworfene bleiben verworfen.
- **Zurücknehmen:** Setzt du die Haupttask wieder auf *Open* (oder gibst ihr eine Deadline), werden die mitgezogenen Untertasks wieder offen; ihre alte Deadline kommt nicht zurück, sie übernehmen die neue der Haupttask.
- Eine verworfene Untertask zählt nicht mehr zum Fortschritt (∑) und zur Schätzung ihrer Haupttask.
- In der Overview stehen beide in der Ansicht **Set aside** (Kapitel 11).
- **Priorität:** zwei Systeme zur Wahl – siehe unten **Prioritäten: Stufen oder Eisenhower**.
- **Link** im Panel: eine Map des Projekts, eine Webadresse oder ein **Ordner / eine Datei auf dem PC** (`C:\Projekte\Abrechnung`, `\\server\share\Team`; „Als Pfad kopieren“ aus dem Explorer funktioniert auch). Der kleine **↗**-Knopf an der Note (oder `Ctrl+Klick`) öffnet ihn.
  - Ein Ordner öffnet sich als Dateiliste in einem neuen Browser-Tab. Den Windows-Explorer selbst darf der Browser nicht starten – dafür kopiert MindMapper den Pfad in die Zwischenablage: `Win+E`, `Ctrl+L`, `Ctrl+V`.

### Estimate: wie viel Arbeit steckt darin – und warum das zählt

**Estimate** (Schätzung) ist deine Einschätzung, wie viel **Arbeitszeit** eine Sache insgesamt braucht – nicht, wie lange sie im Kalender dauert. „Bericht schreiben: 6h“ heißt sechs Stunden Arbeit, egal ob sie an einem Tag oder verteilt über zwei Wochen anfallen.

- **Eingabe:** im Panel unter **Details → Estimate** oder per Klick auf den ⏱-Chip einer Task: `90m`, `1h 30m`, `2h`, `1d` (= ein Arbeitstag, also so viele Stunden wie unter *Hours / work day* eingestellt; gespeichert werden die Stunden).
- **Warum sie wichtig ist:** Die Schätzung ist die eine Zahl, aus der MindMapper alles Weitere rechnet. Ohne sie ist eine Aufgabe nur ein Eintrag in einer Liste – mit ihr weiß das Programm, ob deine Woche aufgeht:
  - **Projektaufgabe** (*Deadline* + *Estimate*): Der Restaufwand wird auf die Tage bis zur Deadline verteilt und erscheint in der Auslastung (Kapitel 13).
  - **Routine** oder **Termin** (*Repeat* / *Scheduled* + *Estimate*): Die Zeit wird an ihren Tagen von der Kapazität abgezogen – diese Stunden stehen für Projektarbeit nicht mehr zur Verfügung.
  - **Restaufwand** = Schätzung × (1 − Fortschritt). Eine 6-h-Aufgabe mit 50 % zählt noch 3 h.
  - **Statusleiste, Puffer, Matrix:** Alle drei rechnen damit. In der Eisenhower-Matrix ist die **Kreisfläche** die Schätzung – aufgeblähte Aufgaben fallen dort sofort auf.
  - **Ohne Schätzung** zählt eine Aufgabe mit Deadline oder Termin **nicht** mit. Die Statusleiste meldet sie als „n without estimate“, damit nichts unbemerkt durchrutscht.
- **Wie genau?** Grob genügt. Lieber etwas zu großzügig als zu knapp – eine Schätzung, die später nicht passt, korrigierst du einfach; die Planung rechnet sofort neu. Wird eine Aufgabe größer als ein, zwei Tage, lohnt es sich, sie in **Untertasks** zu zerlegen (Kapitel 12): Die Schätzung der Haupttask ist dann der Gesamtaufwand, die Untertasks teilen ihn auf.

### Ist-Zeit: wie gut schätze ich?

Neben der Schätzung kannst du festhalten, wie lange eine Aufgabe **wirklich** gedauert hat – die **Ist-Zeit**. Mit der Zeit siehst du daran, ob du eher zu knapp oder zu großzügig schätzt.

- **Eingabe:** im Panel unter **Details → Ist-Zeit**, im selben Format wie die Schätzung (`1h 30m`). Ist sie gesetzt, zeigt die Task einen eigenen Chip mit Stoppuhr; ein Klick darauf öffnet die Abfrage. Leer heißt „nicht erfasst“.
- **Abfrage beim Abhaken:** Hakst du eine Task mit Schätzung ab (Status *Done* oder 100 %), fragt MindMapper „Wie lange hat es gedauert?“. Das Feld ist leer – trag nur ein, was du weißt; **= 2h** übernimmt die Schätzung, wenn es wirklich so lange gedauert hat. **Überspringen** lässt die Ist-Zeit leer. Werden mehrere Tasks auf einmal abgehakt, stehen sie zusammen in einer Abfrage – auch beim Abhaken in *Overdue* / *Open tasks* eines Plans, wenn die Untertasks mit abgehakt werden (dann steht der Name ihrer Map dabei; die Ist-Zeit wird in diese Map geschrieben). Nicht gefragt wird bei Terminen, Routinen, Tasks ohne Schätzung und Tasks, die schon eine Ist-Zeit haben.
- **Abschalten:** Panel ohne Auswahl → **Planungskapazität** → *Beim Abhaken nach der Ist-Zeit fragen*. Die Einstellung gilt für den Projektordner (PC und Handy gleich). Die Ist-Zeit im Panel lässt sich immer setzen.
- **Schätzung zu Beginn:** Sobald du an einer Task anfängst (*In progress*, Fortschritt über 0 % oder erledigt), merkt sich MindMapper ihre Schätzung. Korrigierst du die Schätzung danach, bleibt der Anfangswert für den Vergleich erhalten – das Panel zeigt ihn dann als Hinweis an. Die Planung rechnet weiter mit der aktuellen Schätzung.
- Die Ist-Zeit ändert an der Planung nichts. Ausgewertet wird sie in der Overview unter **Estimates** (Kapitel 11): nach Tags und pro Projekt.
- **Stoppuhr (freiwillig):** Am Ende der Chip-Zeile einer Task steht ein unauffälliges **▶**. Ein Klick startet die Uhr – sie wird rot, pulsiert leicht und zeigt die Startzeit (`■ 09:12`); so siehst du, dass du sie später stoppen musst. Ein Klick auf **■** stoppt sie, und der Lauf kommt als Zeile unter die Chips: `28.10. 09:12–10:05  53m`.
  - Die Liste wird **nicht verrechnet** – die Ist-Zeit trägst du weiterhin selbst ein. In der Abfrage beim Abhaken bietet ein Knopf **⏱ 1h 18m** die Summe der Liste an; übernommen wird sie nur, wenn du ihn drückst.
  - Ein falscher Eintrag lässt sich mit **×** (erscheint beim Darüberfahren) löschen. Ein Lauf unter einer Minute (versehentlich geklickt) wird gar nicht erst eingetragen.
  - **Korrigieren:** Klick auf einen Eintrag öffnet ihn mit **Tag**, **Von**, **Bis** und **Dauer**. Änderst du die Dauer, rückt *Bis* mit; *Bis* vor *Von* heißt „am nächsten Tag“. Dort lässt er sich auch löschen.
  - **Vergessen zu stoppen:** Lief die Uhr länger als 3 Stunden, öffnet sich der Eintrag beim Stoppen gleich zum Korrigieren („Lief 4h – rechtzeitig gestoppt?“).
  - **Nachtragen:** Das kleine **+** neben ▶ (erscheint beim Darüberfahren oder wenn die Task ausgewählt ist) trägt eine Zeit von Hand ein – etwa wenn du vergessen hast, die Uhr zu starten. Vorgeschlagen wird die letzte halbe Stunde bis jetzt.
  - Hakst du eine Task mit laufender Uhr ab (oder stellst sie zurück / verwirfst sie), wird die Uhr gestoppt und der Lauf eingetragen.
  - Die laufende Uhr steht in der Map-Datei: Gestartet am PC, siehst und stoppst du sie auch auf dem Handy. Start und Stopp sind je eine normale Änderung der Map (Strg+Z nimmt sie zurück).

### Prioritäten: Stufen oder Eisenhower

MindMapper kennt zwei Arten, Wichtigkeit festzuhalten. Pro Projektordner gilt eine davon.

- **Umstellen:** Im Panel rechts, wenn **nichts markiert** ist (leere Fläche anklicken) → Abschnitt **Planning capacity** (*Planungskapazität*) → Auswahl **Priorities** (*Prioritäten*): **Levels (Low … Urgent)** oder **Eisenhower**. Gespeichert in `mindmapper.settings.json` des Ordners – ein Arbeitsordner kann Eisenhower nutzen, ein privater die Stufen.

![Panel ohne Markierung: unter „Planning capacity“ wählt „Priorities“ das System](docs/handbuch/prioritaeten.png)

- **Stufen** (*Levels*): eine Skala **None – Low – Medium – High – Urgent** (*Keine – Niedrig – Mittel – Hoch – Dringend*), farbig von grün bis rot. Schnell gesetzt, gut für viele kleine Aufgaben. Sortiert und gefiltert wird nach dieser Reihenfolge.
- **Eisenhower:** Statt einer Stufe beantwortest du für jede Aufgabe zwei Fragen – **Ist es wichtig?** und **Ist es dringend?** Daraus entstehen vier Felder plus „noch offen“ (Tabelle unten). Die Namen beschreiben nur den Zustand, sie schreiben keine Handlung vor. Eisenhower hilft vor allem, wenn sich alles gleich dringend anfühlt: Es trennt *wichtig* von *dringend* und zeigt, welche wichtigen Aufgaben ständig liegen bleiben. Nur in diesem Modus gibt es in der Overview die **Matrix** (Kapitel 11).

| Eisenhower-Feld | Bedeutung |
|---|---|
| **Important + urgent** (*Wichtig + dringend*) | zählt und drängt |
| **Important only** (*Nur wichtig*) | zählt, hat aber noch Zeit – hier passiert die eigentliche Arbeit, wenn man sie einplant |
| **Urgent only** (*Nur dringend*) | drängt, bringt dich aber nicht weiter |
| **Neither** (*Weder noch*) | weder wichtig noch dringend |
| **Not classified** (*Nicht eingeordnet*) | noch nicht entschieden |

- **Setzen an der Note:** im Panel unter **Details → Priority** bzw. **Eisenhower**, bei Tasks auch per Klick auf den Chip. In der Matrix zusätzlich per Ziehen.
- **Wechseln verliert nichts:** Stufe und Eisenhower-Feld werden getrennt gespeichert. Beim Umstellen wird nichts umgerechnet und nichts gelöscht; Chips, Panel, Filter und Übersicht zeigen nur das gewählte System. Stellst du zurück, ist die alte Einordnung wieder da.

## 5. Die Task: Projektaufgabe, Termin oder Routine

Fast alles in MindMapper dreht sich um Aufgaben: Auslastung, Pläne, Overview, Routinen. Aufgaben sind Notes vom Typ **Task**: Sie zeigen ihre Details als Chips mit Klickmenü, haben Fortschritt und Untertasks. **Was** für eine Aufgabe eine Task ist – Projektaufgabe, Termin oder Routine – entscheiden die Felder, die du im Panel unter **Details** setzt.

**Die Grundfrage – drei Fragen, eine Antwort:**
- Kommt es **regelmäßig** wieder (jeden Dienstag, 5 h pro Woche)? → **Routine** (*Repeat*)
- Findet es an einem **bestimmten Tag** statt (Workshop am 12.11., 9:00)? → **Termin** (*Scheduled*)
- Muss es **bis zu einem Tag fertig** sein (Bericht bis Freitag)? → **Projektaufgabe** (*Deadline*)
- Dazu fast immer: **wie lange** dauert es? → *Estimate*. Ohne Schätzung kann MindMapper keine Zeit einplanen.

### Jede Note lässt sich in eine Task umwandeln

Das Besondere an MindMapper ist die **freie Struktur**: Du musst nicht vorher wissen, was aus einem Gedanken wird. Jede Note – eine einfache Note, eine Überschrift, eine To-do-Liste oder eine Outline – lässt sich jederzeit in eine Task umwandeln, ohne sie neu anzulegen.

**Beispiel:** Du notierst einen Gedanken als einfache Note – „Workshop für die neuen Studierenden?“. In den nächsten Tagen hängen sich weitere Notes daran: Themen, Raum, wer hilft mit. Irgendwann ist klar: Das ist kein Gedanke mehr, das ist eine Aufgabe.
1. Rechtsklick auf die Note → **Change type → Task**. Text, Tags und alle Verbindungen bleiben erhalten (Einträge einer To-do-Liste werden zu Kästchen, abgehakte bleiben abgehakt).
2. Hängen an ihr weitere Notes, fragt MindMapper: *„Auch die 3 Note(s) darunter zu Tasks machen?“* – mit **Ja** wird der ganze Zweig zu Tasks, und die angehängten Notes sind jetzt ihre **Untertasks** (geteilte Schätzung, Fortschritt ∑, Kapitel 12). Später geht das auch per Rechtsklick → **Make tasks (with notes below)**.
3. Details setzen: *Estimate* `6h` und *Deadline* – fertig ist die Projektaufgabe. Mit *Scheduled* statt Deadline wird sie zum Termin, mit *Repeat* zur Routine.

Mitgenommen werden Notes, Überschriften, To-do-Listen und Outlines, die per Pfeil darunter hängen (beliebig tief); Bilder, Dateien, Gruppen, Links und Code bleiben, wie sie sind. Ein `Ctrl+Z` macht die ganze Umwandlung wieder rückgängig.

### Was wird aus meiner Task?

Es gilt die **erste** Zeile, die passt:

| Gesetzt im Panel | Die Task ist … | Wirkung auf deine Zeit | Wo sie auftaucht |
|---|---|---|---|
| *Repeat* wöchentlich / monatlich | 🔁 **Routine** mit festen Tagen (blaues 🔁) | zieht ihre *Estimate* an jedem ihrer Tage von der Kapazität ab | Tages- und Wochenplan (Spalte des Tages), Workload → *Routines* |
| *Repeat* *Time budget per week* / *Several times per week* | 🔁 **Routine** ohne feste Tage | der Wochenanteil wird auf die Arbeitstage der Woche verteilt | Wochenplan: Liste ihrer Kategorie (bzw. *Routines this week*) |
| *Repeat* in einer **Nice-to-have-Kategorie** | 🔁 **Nice-to-have-Routine** (orangefarbenes 🔁) | **keine** – wird nicht angerechnet, nur zum Abhaken und Dranbleiben | wie oben; Workload-Seite ausgegraut |
| *Repeat* *Day(s) off / vacation* | 🏖 **Urlaub / frei** | Tag ohne Kapazität (oder weniger, wenn *Estimate* gesetzt) | 🏖-Eintrag im Plan |
| *Scheduled* (Termin, optional Uhrzeit) | 📌 **Termin** | blockt die *Estimate* an genau diesem Tag – auch abgehakt | Tages- und Wochenplan, Overview, Workload (`−2 h 📌`), Konfliktmeldung |
| *Scheduled* + **ganztägig** (optional *bis*) | 📌 **ganztägiger Termin** | blockt den ganzen Tag bzw. alle Tage bis *bis*, wie Urlaub; Routinen mit festem Tag entfallen | Tages- und Wochenplan (an jedem Tag), Overview, Workload (`−8 h 📌`), Konfliktmeldung |
| *Deadline* + *Estimate* | **Projektaufgabe** | der Restaufwand wird auf die Tage bis zur Deadline verteilt | Overview, Matrix, Workload, Puffer, Statusleiste (Kapitel 11) |
| nur *Estimate* | Aufwand **ohne Frist** | wird nicht verteilt, nur gemeldet („… h ohne Deadline“) | Overview, Hinweis auf der Workload-Seite |
| nur *Deadline* | Frist **ohne Aufwand** | zählt nicht – Hinweis „without estimate“ | Overview |
| nichts davon | offene Aufgabe | keine | Overview |

**Gut zu wissen:**
- **Repeat schlägt alles.** Eine Task mit Regel ist immer eine Routine; Deadline oder Termin daneben spielen keine Rolle (und werden darum gar nicht erst angezeigt). Routinen stehen nicht in den Aufgabenlisten des Overview, sondern auf der Workload-Seite unter *Routines* (mit Verlauf ▣□).
- **Termin oder Deadline – nie beides.** Wer eins setzt, löscht das andere (Kapitel 4).
- **Erledigt** (*Done*, 100 %) oder **verschoben** (→ andere Map) zählt nicht mehr als Arbeit. Ausnahme **Termin**: Abgehakt bleibt seine Zeit an dem Tag reserviert – er hat ja stattgefunden. Vergangene Tage zählen nie.
- **Fortschritt** verringert den Restaufwand: 10 h geschätzt, 40 % erledigt → 6 h werden noch verteilt.
- **To-do-Listen** (z. B. die Spalten der Tages- und Wochenpläne) zählen nur mit Schätzung, anteilig nach offenen Einträgen (4 von 8 offen → halbe Schätzung).
- **Haupt- und Untertasks** teilen sich eine Schätzung (Kapitel 12); eine große Aufgabe bekommt bei Bedarf ihre eigene Map (Kapitel 10).

### Der Weg einer Task

1. **Festhalten:** Rechtsklick → **Insert → Task**, Stichpunkte notieren. Noch ohne Felder ist sie nur eine offene Aufgabe im Overview.
2. **Planen:** *Estimate* und *Deadline* setzen (Klick auf die Chips). Jetzt rechnet MindMapper: Die Statusleiste zeigt, wie sich die Woche füllt, das Panel unter **Workload**, wie viel Puffer bis zur Deadline bleibt.
3. **Aufteilen:** Große Aufgaben per Pfeil in Untertasks zerlegen – der Fortschritt der Haupttask rechnet sich dann selbst (∑).
4. **Termin daraus machen:** Wird aus „Workshop vorbereiten bis Freitag“ ein fester Block („Workshop, Do 9:00, 3 h“), *Scheduled* setzen: Die Deadline verschwindet, die Zeit ist an dem Tag geblockt, und 📌 steht im Tages- und Wochenplan. Den 📌 im Plan abhaken setzt die Task auf *Done* – und umgekehrt.
5. **Abschließen:** Status *Done* oder 100 %. Solange sie offen ist, steht die Aufgabe in jedem laufenden Plan unter **Open tasks** bzw. **Overdue** (Kapitel 8) – sie selbst bleibt in ihrer Map. Umziehen lässt sie sich per **Move to map** (Kapitel 9).
6. **Wiederkehrend?** Wird etwas zur Gewohnheit (jeden Dienstag), *Repeat* setzen – ab jetzt ist es eine Routine.

### Beispiel: Zeitfresser sichtbar machen

Oft bleibt für Projekte weniger Zeit als gedacht – weil viel Zeit in Kleinkram fließt, der nirgends steht. Routinen machen diese Zeit sichtbar:

1. Lege eine Map **Routinen** an und trage ehrlich ein, was regelmäßig Zeit kostet – jede Sache als Task mit *Repeat* und *Estimate*, z. B.:
   - „E-Mails“ – *Weekly*, Mo–Fr, `30m`
   - „Teammeeting“ – *Weekly*, Di 10:00, `1h 30m`
   - „Studentenbetreuung“ – *Time budget per week*, `5h`
   - „Verwaltung / Formulare“ – *Time budget per week*, `2h`
2. **Overview → Workload:** Unter *Routines* steht die Summe, hier `11 h` pro Woche (2,5 + 1,5 + 5 + 2). Bei 40 h Kapazität bleiben für Projekte nur noch 29 h. Die Tageszeilen zeigen rechts die wirklich verfügbare Zeit – am Dienstag ist es am engsten.
3. Im **Panel** jeder Routine steht, was sie pro Woche kostet („Routine: nimmt etwa 2,5 h pro Woche von deiner Kapazität.“) – die großen Brocken fallen sofort auf.
4. **Ausprobieren:** Stell eine Schätzung testweise um (E-Mails `15m` statt `30m`). Eine Routine ändert nicht deine Arbeit, sondern die **verfügbare** Zeit: In der Statusleiste wächst die Wochenzeit hinter dem Schrägstrich um gut 1 h (z. B. `Week 26 h / 29 h` → `/ 30,3 h`), und sie meldet den größeren Puffer bis zur knappsten Deadline (`smallest buffer +2 h → +4 h`). So siehst du, wo sich Einsparen lohnt – und mit `Ctrl+Z` ist alles wieder wie vorher.
5. **Dranbleiben:** Die Routinen stehen in den Tages- und Wochenplänen zum Abhaken. Ihr **Verlauf** (▣ erledigt, □ verpasst) zeigt nach ein paar Wochen, was wirklich passiert und was nur im Plan steht.
6. **Einmalige Zeitfresser** (Klausuraufsicht, Gutachten-Sitzung) als **Termin** mit Schätzung eintragen – dann stimmt die Kapazität auch in Ausnahmewochen, und MindMapper warnt, wenn ein Termin nicht mehr in den Tag passt.

### Beispiel: Nice-to-have-Routinen, die nicht auf die Zeit angerechnet werden

„Schlagzeug: Rhythmus-Übungen“ als *Several times per week*, **3×**, `30m`, Kategorie **Schlagzeug** (*Nice to have*): Der Wochenplan bekommt drei Kästchen auf dem Zettel „🥁 Schlagzeug“, von der Kapazität geht nichts ab, und die Serie („4 Wochen in Folge“) motiviert. Dieselbe Bandprobe in einer Kategorie **ohne** das Häkchen zählt dagegen voll – so lässt sich derselbe Ordner für Arbeit oder für private Projekte nutzen. Mehr dazu in Kapitel 14.

## 6. Filter

Toolbar **Filter** öffnet die Filterleiste: Suchtext, Tags (*any* / *all*), Status, Priorität, Datum, Typ. Der Filter wirkt auf die **offene Map**.
- **Datum** hält Fristen und Termine auseinander:
  - **Fristen:** *Überfällig* · *Heute fällig (oder überfällig)* · *Fällig in 7 Tagen* · *Hat eine Frist*. Erledigte, zurückgestellte und verworfene Aufgaben sind nie „fällig“.
  - **Termine:** *Heute* · *Heute und in den nächsten 7 Tagen* · *Hat einen Termin* · *Vorbei*. Ein vergangener Termin ist **vorbei, nicht überfällig**. Ein ganztägiger Termin über mehrere Tage zählt an jedem seiner Tage – eine laufende Konferenz steht also unter *Heute*.
  - **Sonst:** *Routinen* (🔁, auch freie Tage 🏖) · *Ohne Schätzung* – Tasks mit Frist oder Termin, aber ohne Aufwand, also das, was die Statusleiste als „without estimate“ meldet (ganztägige Termine brauchen keine Schätzung, Haupttasks mit geschätzten Untertasks auch nicht) · *Ohne Datum* (weder Frist noch Termin noch Routine).
- **Dim** blendet nicht passende Notes ab, **Hide** versteckt sie.
- **Keep sub-notes** lässt Notes sichtbar, die per Pfeil unter einem Treffer hängen oder in einer passenden Gruppe liegen.

## 7. Projekt: mehrere Maps

- **+ New map** legt eine Map an – leer oder als Vorlage (siehe Kapitel 8), in einem beliebigen (Unter-)Ordner.
- **Rechtsklick auf eine Map** in der Seitenleiste (oder der **⋯**-Knopf, der beim Darüberfahren erscheint): **Open**, **Rename or move…**, **Move to folder**, **Delete map…**. Beim Umbenennen werden Links in allen anderen Maps automatisch angepasst.
- **Links zwischen Maps:** Eine Note mit Link auf eine Map öffnet diese per ↗. Existiert die Map noch nicht, bietet MindMapper an, sie anzulegen.
- **← Back** in der Seitenleiste springt zur vorher geöffneten Map zurück.
- **⚠ n** an einer Map: Konfliktkopien eines Sync-Programms oder aus *Beide behalten* – vergleichen, eine Version behalten, aufräumen (Kapitel 1, **Synchronisierter Ordner**).

## 8. Wochen-Board und Pläne

### Board und Maps: planen und denken getrennt

Oben links in der Toolbar wechseln zwei große Knöpfe zwischen zwei Arbeitsweisen:

- **Maps** – der Ort zum Denken: Gedanken ordnen, Aufgaben ableiten und in Untertasks zerlegen. Alles wie bisher.
- **Board** – der Ort zum Planen: *Was mache ich diese Woche?* Ein Board mit den Spalten **Backlog | To-Do | Doing | Done** (deutsch: *In Arbeit*, *Erledigt*) und einer Zeile pro Projekt.

Im Board-Modus gibt es keine Map und keine Map-Werkzeuge, im Maps-Modus kein Board. **Overview** und Statusleiste gibt es in beiden. MindMapper merkt sich auf jedem Gerät, in welchem Modus du zuletzt warst. Das Board braucht einen geöffneten Projektordner, denn es zeigt die Aufgaben **aller** Maps.

**Das Board speichert nichts Eigenes.** Es zeigt, was in den Maps steht:

| Spalte | Was dort steht |
|---|---|
| **Backlog** | die offenen **Haupttasks** aller Maps, nach Deadline sortiert, überfällige rot markiert. Haupttasks **ohne** Deadline stehen eingeklappt unten in ihrer Zeile („3 ohne Frist ▸“). |
| **To-Do** | Aufgaben, die für diese Woche vorgemerkt sind und noch nicht laufen. Was für eine frühere Woche vorgemerkt war und noch offen ist, bleibt stehen, mit **„aus KW 46“**. |
| **Doing** | Aufgaben mit Status *In progress*. |
| **Done** | was in dieser Woche erledigt wurde, auch Ungeplantes (**„ungeplant“**). |

- **Eine Haupttask mit Untertasks ist ein Projekt:** Sie bleibt im Backlog, ihre Untertasks sind die Karten, die durch die Woche wandern. An der Haupttask steht, wie viele Teile diese Woche dran sind („2 Teile diese Woche“).
- **✂ nicht zerlegt:** Eine Aufgabe, deren nicht aufgeteilter Rest größer ist als ein Arbeitstag (*Hours / work day*), ist vermutlich noch nicht durchdacht. Zerlegt wird in der Map, nicht auf dem Board. Willst du so eine Aufgabe vormerken, fragt MindMapper: **In der Map zerlegen ↗** (öffnet die Aufgabe), **Trotzdem vormerken** oder **Abbrechen**. Die Markierung bleibt an der Karte, bis die Aufgabe zerlegt ist.
- **Zeilen = Projekte:** Unter **Zeilen…** legst du fest, welche Tags Projekte sind, und in welcher Reihenfolge. Eine Karte steht in der Zeile ihres ersten Tags aus dieser Liste; eine Untertask ohne eigenen passenden Tag in der Zeile ihrer Haupttask; alles andere unter **Sonstige**. Gespeichert wird die Liste im Projektordner (`mindmapper.settings.json`).
- **Stunden:** Oben steht **geplant / verfügbar**: geplant = was von den Karten in To-Do und Doing noch übrig ist, verfügbar = die Stunden der Woche ab heute nach Routinen, Terminen und freien Tagen. Grün passt, gelb = über 85 %, rot = mehr geplant als Zeit da ist. Karten ohne Schätzung zählen nicht mit, darauf weist die Spalte hin.
- **Soll:** An jeder Zeile und oben steht, was die Fristen diese Woche verlangen – die Rechnung der Workload-Seite (Kapitel 13), nach Projekten aufgeteilt. Das Vormerken ändert das Soll **nicht**: So siehst du, ob dein Plan zu dem passt, was die Fristen brauchen (`Soll 20 h · geplant 12 h`).
- **Doing-Warnung:** 1 Karte grün, 2 gelb (grenzwertig), ab 3 rot – zu viel gleichzeitig angefangen.
- **Fest diese Woche:** Die Zeile über dem Board zeigt Routinen (an ihren Tagen, Wochenbudgets einmal mit ihren Kästchen), Termine und freie Tage. Das ist die Zeit, die vor jeder Projektarbeit schon vergeben ist. **Abhaken** mit einem Klick auf ☐: Das wirkt wie das Abhaken im Wochenplan – der Eintrag im Wochen- (und ggf. Tages-)plan wird abgehakt, bei einem Termin auch die Termin-Note; Verlauf und Serie der Routinen zählen es. Abhaken geht nur, was heute oder früher stattfand. Gibt es den Wochenplan dieser Woche noch nicht, legt das Board ihn im Hintergrund an. Bei Wochenbudgets und „x-mal pro Woche“ hakt ein Klick auf ein Kästchen bis zu diesem ab, ein Klick auf ein abgehaktes nimmt es (und die danach) zurück. Ein Klick auf den Text öffnet die Note in ihrer Map.
- **Blättern:** Mit **‹ ›** zur vorigen oder nächsten Woche, ein Klick auf die Woche führt zurück zu dieser. Kommende Wochen zeigen, was für sie vorgemerkt ist, und ihre Termine – auch ohne dass es den Wochenplan schon gibt. Vergangene Wochen sind nur zum Ansehen: Was war vorgemerkt, was ist liegen geblieben, was wurde erledigt.
- **Karten verschieben:** Mit der Maus eine Karte in eine andere Spalte **ziehen** – oder **⇄** oben rechts an der Karte antippen (Handy, Tablet) und **→ To-Do / → In Arbeit / → Erledigt / → Backlog** wählen. Das ändert die Task in ihrer Map:
  - **→ To-Do:** für die gezeigte Woche vorgemerkt; war sie in Arbeit oder erledigt, ist sie wieder offen.
  - **→ In Arbeit:** Status *In progress* (noch nicht vorgemerkt: für diese Woche).
  - **→ Erledigt:** Status *Done*, 100 %, mit dem Tag; wie beim Abhaken in der Map stoppt die Stoppuhr und MindMapper fragt nach der tatsächlichen Zeit.
  - **→ Backlog:** nicht mehr vorgemerkt, wieder offen.
  - In einer **kommenden** Woche gibt es nur Backlog und To-Do, eine **vergangene** ist nur zum Ansehen.
  - **Strg+Z** auf dem Board nimmt den letzten Zug (oder das letzte Abhaken) zurück.
  - Die Map der Task wird einen Moment später gespeichert – mehrere Züge hintereinander schreiben sie einmal (wichtig für synchronisierte Ordner).
- **Projekte:** **☰** an einer Haupttask mit Untertasks listet ihre offenen Untertasks – anklicken merkt sie für die gezeigte Woche vor (✓ = schon vorgemerkt, nochmal klicken = zurück ins Backlog). Die Haupttask selbst wandert nicht.
- **Zur Note:** **In der Map öffnen ↗** (im Menü ⇄ / ☰ einer Karte oder im Panel) wechselt zu den Maps, öffnet die Map und markiert die Note. **Wochenplan ↗** öffnet den Wochenplan der gezeigten Woche; fehlt er für diese oder eine kommende Woche, wird er angelegt. **↻** liest alle Maps neu (das passiert auch, wenn du in die App zurückkehrst).
- **Vormerken in der Map:** Rechtsklick auf eine Task → **Wochen-Board** → **Diese Woche** / **Nächste Woche** / **Nicht vorgemerkt (Backlog)**. Eine Task mit Untertasks wird über ihre Untertasks geplant. Vorgemerkte Tasks tragen in der Map den Chip **▦ KW 47** (rot, wenn die Woche vorbei ist); ein Klick darauf ändert die Woche.
- **Karten bearbeiten wie in der Map:** Jede Karte ist die Task selbst – mit Fortschrittsbalken, Chips, Stoppuhr ▶/■ und ihren Zeilen (die ersten drei, „+ n weitere“ klappt den Rest auf):
  - **Chips** anklicken öffnet dasselbe Menü wie in der Map (Status, Frist, Aufwand, Fortschritt …).
  - **▶ / ■** startet und stoppt die Stoppuhr; die Liste der Läufe (korrigieren, von Hand eintragen) zeigt die gewählte Karte.
  - **Kästchen** in den Zeilen lassen sich abhaken.
  - Ein **Klick auf die Karte** wählt sie: Das **Panel** zeigt ihre Details – Datum, Aufwand, Ist-Zeit, Fortschritt, Auslastung, Wiederholung, Status, Priorität, Tags, Link. Die gewählte Karte zeigt auch ihre leeren Chips. Nochmal klicken, **Esc** oder **✕** im Panel: nicht mehr gewählt. Auf dem Handy kommt das Panel von unten.
  - Es gelten dieselben Regeln wie in der Map: Haupttask erledigt → offene Untertasks mit, Untertasks heben die Schätzung der Haupttask an, Erledigt-Datum, erste Schätzung, Frage nach der tatsächlichen Zeit.
  - **Nicht auf dem Board:** Text, Typ, Form, Farben und Löschen – dafür **In der Map öffnen ↗**. Text ist Denkarbeit und gehört in die Map.
  - Gespeichert wird in der Map der Task (bei einer anderen als der offenen: einen Moment später, mehrere Änderungen auf einmal). **Strg+Z** auf dem Board nimmt auch diese Änderungen zurück.

### Tages-, Wochen- und Monatspläne

- Vorlagen im Dialog **New map**: **Day plan** (Morning / Afternoon / Evening), **Week plan** (eine Spalte pro Tag), **Month plan** (eine Spalte pro Woche). Über dem Titel steht eine Reihe mit **Overdue**, **Open tasks**, **Goals** und **Notes** – das Wesentliche auf einen Blick, ohne dass die Map nach links ausufert. Diese vier Listen **wachsen nach oben**: Kommt ein Eintrag dazu, bleibt ihre Unterkante stehen, sodass sie nie in den Titel laufen. Die Listen der Routinen (Wochenplan) stehen links neben Montag, oben bündig mit den Tagesspalten – die, die zählen, direkt daneben, *Nice-to-have*-Listen weiter außen. Solange ein Plan noch nicht läuft (z. B. die nächste Woche), stehen nur Goals und Notes mittig über dem Titel; sobald Overdue und Open tasks dazukommen, rückt die Reihe zusammen und bleibt mittig – außer du hast Goals oder Notes schon selbst verschoben. Pläne, die vor dieser Änderung angelegt wurden, behalten ihre alte Anordnung (Goals links, Notes rechts).
- Die Pläne sind verknüpft: Monat → Wochen → Tage (↗ an Spalten bzw. Überschrift).
- Namen: `Days/2026-10-21`, `Weeks/2026-W43`, `Months/2026-10`. Wer das Namensschema verlässt, verliert die automatische Verknüpfung.
- **Termine (📌):** Neue Tages- und Wochenpläne bekommen alle offenen Notes mit Termin aus allen Maps als Eintrag – im Wochenplan in der Spalte des Tages, im Tagesplan nach Uhrzeit (ab 12 Uhr *Afternoon*, ab 17 Uhr *Evening*, sonst *Morning*). Ein ganztägiger Termin über mehrere Tage steht an **jedem** seiner Tage (`📌 Konferenz · all day`), und an diesen Tagen kommen keine 🔁-Routinen mit festem Tag dazu. Wie Routinen werden sie nicht übertragen.
- **Nachtragen:** Kommt ein Termin oder eine Routine erst dazu, wenn der Plan schon existiert, wird der Eintrag beim nächsten **Öffnen** des Plans nachgetragen (Hinweis in der Statusleiste). Das gilt nur für heute und spätere Tage; vergangene Tage bleiben, wie sie sind. Ein Eintrag, den du gelöscht hast, kommt nicht wieder. Hast du eine Routine oder einen Termin umbenannt (oder Uhrzeit / Dauer geändert), bekommen die **offenen** Einträge beim Öffnen den neuen Text; abgehakte behalten ihren alten.
- **Zur Notiz springen:** Hinter jedem 🔁-, 📌- und 🏖-Eintrag erscheint beim Darüberfahren ein kleines **↗**. Ein Klick öffnet die Map mit der Original-Note (Termin, Routine, Urlaub) und zeigt die Note – praktisch, wenn dort weitere Notizen zum Termin stehen.
- **Aufräumen:** Ebenfalls beim Öffnen verschwinden **offene** Einträge (ab heute), deren Termin oder Routine gelöscht wurde, deren Termin jetzt an einem anderen Tag ist oder deren Routine an dem Tag nicht mehr stattfindet. **Abgehakte** Einträge und vergangene Tage bleiben stehen. Kann eine Map nicht gelesen werden, wird zur Sicherheit nicht aufgeräumt.
- **Abhaken im Tages- oder Wochenplan:** Ein 🔁- oder 📌-Eintrag steht im Tagesplan und im Wochenplan. Wird er in einem davon abgehakt (oder wieder geöffnet), passiert das im anderen Plan desselben Datums automatisch mit. Bei einem 📌-Termin gilt das auch für die Original-Note, in beide Richtungen: Wird die Note auf *Done* gesetzt, sind ihre Einträge in Tages- und Wochenplan abgehakt. **Strg+Z** nimmt das Abhaken überall zurück. Die Regel-Note einer Routine bleibt offen, und ein auf einen anderen Tag verschobener Termin wird vom Eintrag des alten Tages nicht berührt. Voraussetzung: Der Projektordner ist verbunden.
- **Plan später angelegt oder geöffnet:** Hast du etwas im Wochenplan abgehakt, bevor es den Tagesplan gab (oder umgekehrt), kommt der Eintrag im neuen Plan gleich abgehakt hinein. Ein bereits erledigter Termin steht ebenfalls abgehakt im neuen Plan. Beim Öffnen eines bestehenden Plans werden Einträge abgehakt, die inzwischen anderswo abgehakt wurden (z. B. auf dem Handy).
- **Overdue und Open tasks:** Jeder laufende Tages-, Wochen- und Monatsplan hat zwei Listen (in neueren Plänen in der Reihe über dem Titel, sonst links) mit den **offenen Haupttasks des ganzen Projekts** – aus allen Maps:
  - **Overdue** (rot): Deadline überschritten, die älteste oben.
  - **Open tasks** (blau): Deadline ab heute bis **4 Wochen** voraus, die knappste oben; danach die offenen Aufgaben **ohne Deadline**. Was später fällig ist, zählt der Titel mit („Open tasks (+3 later)“) – zu sehen in der Overview.
  - Ein Eintrag sagt, worum es geht: `Budget Plan · 📅 30.10. · ☑ 2/4 · 45 %` – Deadline, erledigte / alle Untertasks, Fortschritt. Untertasks stehen nicht einzeln in der Liste; sie hängen an ihrer Haupttask.
  - Die **Aufgabe bleibt, wo sie entstanden ist** – mit ihren Pfeilen, ihrer Gruppe und ihren Untertasks. Die Listen verweisen nur auf sie und zählen nicht in Auslastung oder Overview.
  - **↗** am Eintrag öffnet die Map der Aufgabe und zeigt sie dort – zum Abhaken einzelner Untertasks.
  - **Abhaken in der Liste** hakt die Aufgabe selbst ab (Status *Done*, 100 %), auch wenn sie in einer anderen Map liegt. Hat sie noch offene Untertasks, fragt MindMapper vorher: „… hat 2 offene Untertask(s). Sie werden mit abgehakt – fortfahren?“ – *Abbrechen* lässt alles, wie es war. Hakst du den Eintrag wieder aus, ist die Aufgabe wieder offen; ihre Untertasks bleiben, wie sie sind.
  - **Nachgeführt** werden die Listen, wenn du einen laufenden Plan öffnest: Neues kommt dazu, Erledigtes wird abgehakt, eine Aufgabe über ihrer Deadline wandert nach *Overdue*, Gelöschtes verschwindet. Nur dann wird der Plan auch gleich gespeichert. Ändern sich nur Deadline, Fortschritt oder Reihenfolge einer Aufgabe, siehst du das sofort in der Liste; gespeichert wird es erst mit deiner nächsten Änderung am Plan. So wird ein Plan in einem synchronisierten Ordner nicht bei jedem Wechsel neu geschrieben – das hat sonst Konfliktkopien erzeugt. **Vergangene Pläne** behalten ihre Listen, wie sie zuletzt waren. Das **Häkchen** eines Eintrags zeigt aber überall den aktuellen Stand seiner Task: Hast du sie in der Liste von heute abgehakt, ist sie auch in der Liste der Vorwoche abgehakt, und eine wieder geöffnete Task ist überall offen. Das ist nur die Anzeige – der alte Plan wird dafür nicht neu gespeichert. Ein Plan, der im Voraus angelegt wurde, bekommt seine Listen, sobald sein Zeitraum beginnt.
  - **Termine** (Notes mit *Scheduled*) stehen nicht in diesen Listen – sie erscheinen an ihrem Tag als 📌 im Tages- und Wochenplan und in der Overview unter **Appointments**.
- **Carry-over:** Nur noch **lose Einträge** wandern mit – Text, den du direkt in eine Aufgabenliste geschrieben hast (z. B. „Folie 3“ in der Montagsspalte), denn darauf kann kein Verweis zeigen. Beim Anlegen des nächsten Tages / der nächsten Woche / des nächsten Monats landen sie gesammelt in der Liste **Carried over** (Deadline: erster Tag des neuen Plans) und werden im alten Plan als übertragen markiert (→).
  - Übertragen werden nur Einträge von To-do-Listen, die als Aufgabe zählen (siehe Kapitel 11) – die Spalten der Pläne gehören dazu, eine reine Abhakliste (z. B. Einkaufszettel ohne Deadline) bleibt im alten Plan. Einträge einer Liste mit Termin (*Scheduled*) bleiben ebenfalls.
  - Legst du einen Plan **im Voraus** an (z. B. nächste Woche), wird noch nichts übertragen. Sobald der Zeitraum begonnen hat, fragt MindMapper beim Öffnen einmal nach.

### Was passiert automatisch?

Alles, was MindMapper in Tages- und Wochenpläne von selbst einträgt oder ändert, auf einen Blick:

| Wann | Was | Wohin |
|---|---|---|
| Plan wird angelegt | 🔁 Routinen, 📌 Termine, 🏖 Urlaub dieses Tages / dieser Woche | Tagesspalten (Woche) bzw. *Morning / Afternoon / Evening* (Tag) |
| Wochenplan wird angelegt | Routinen ohne feste Tage (Wochenbudgets, „x-mal pro Woche“) | eine Liste je Routine-Kategorie (ohne Kategorie: **Routines this week**) links neben Montag, oben bündig mit den Tagesspalten, siehe Kapitel 14 |
| Plan wird angelegt, sein Zeitraum hat schon begonnen (sonst: beim ersten Öffnen danach, mit Nachfrage) | lose Einträge aus den Aufgabenlisten des vorigen Tages / der vorigen Woche / des vorigen Monats | Liste **Carried over**; im alten Plan als übertragen markiert (→) |
| Ein laufender Tages-, Wochen- oder Monatsplan wird geöffnet | offene Haupttasks aller Maps | Listen **Overdue** und **Open tasks** – angelegt oder nachgeführt |
| Plan wird geöffnet | neue 🔁 / 📌 / 🏖 ab heute dazu; offene Einträge gelöschter oder verschobener Termine / Routinen weg | wie beim Anlegen |
| Abhaken (oder wieder öffnen) irgendwo | derselbe 🔁 / 📌-Eintrag im Tages- und Wochenplan und die Termin-Note | überall mit (Strg+Z nimmt es überall zurück) |

**Nie automatisch:** In **Goals** und **Notes** trägt MindMapper nichts ein. Unerledigte Goals werden auch nicht übertragen. Goals ist eine einfache Abhakliste, außer du gibst ihr selbst eine Deadline, Schätzung oder Priorität. Abgehakte Einträge werden beim Öffnen nie verändert; an vergangenen Tagen wird höchstens abgehakt, was anderswo schon abgehakt ist.

## 9. Notes in eine andere Map verschieben

- Rechtsklick auf eine oder mehrere Notes → **Move to map** → **Next day / Next week / Next month / Today / This week** oder **Other map…**.
- **Other map…** zeigt die Maps als Ordnerbaum (Ordner auf- und zuklappbar, Suchfeld = flache Trefferliste). **New map…** legt eine neue Ziel-Map an: Name und Ordner eingeben. Heißt sie wie ein Tag, eine Woche oder ein Monat (`2026-10-24`, `2026-W44`, `2026-11`), bekommt sie die passende Vorlage.
- **Was mitkommt:**
  - alles, was **unter** der Note hängt, beliebig tief: Notes, auf die ihre Pfeile zeigen (Untertasks, auch erledigte), und bei einer Gruppe deren Inhalt
  - liegt die Note in einer **Gruppe**, die ganze (innerste) Gruppe mit allem darin und allem, was darunter hängt – auch Bilder
  - Pfeile *von außen* auf die Note sind kein Grund zum Mitkommen; diese Notes bleiben, wo sie sind.
  - Die Anordnung bleibt erhalten, Pfeile innerhalb des Pakets werden mitkopiert. Die Statusleiste meldet, wie viele Notes zusätzlich mitgekommen sind.
- Die Kopie landet in der Ziel-Map, das Original bleibt ausgegraut mit dem Hinweis **→ 2026-W44** stehen (Klick öffnet die Ziel-Map). Gezählt wird nur noch die Kopie.
- **Undo move** (Rechtsklick auf ein Original) nimmt den ganzen Umzug zurück, auch die mitgekommenen Notes.

## 10. Map aus einer Note ableiten

- Rechtsklick auf eine Note → **Create map from note…**: Ein kleiner Dialog fragt nach **Name** (vorgeschlagen: Titel der Note) und **Ordner** (vorgeschlagen: Ordner der aktuellen Map; Auswahl aus den Projektordnern oder einen neuen eintippen). Es entsteht eine neue Map (Stichpunkte / Einträge werden als Startpunkt übernommen). Die Note verweist danach auf die Map (**Open derived map ↗**).
- Typischer Einsatz: Eine große Aufgabe bekommt ihre eigene Map für die Detailplanung.

## 11. Overview: alle Aufgaben aller Maps

Toolbar **Overview** (*Übersicht*) sammelt die Aufgaben **aller Maps** des Projektordners in einem Fenster. Sie braucht einen geöffneten Ordner und liest die Maps, die darin gespeichert sind. Eine Map, die noch in keinem Ordner liegt (z. B. ein gerade geladenes Beispiel), fehlt dort, bis du sie mit **File → Save as…** in den Ordner speicherst. Oben wählst du die Ansicht – **By deadline**, **By task**, **Appointments**, **Workload** und (nur im Eisenhower-Modus) **Matrix** –, daneben Suche und Filter. Unten am Bildschirmrand steht dauerhaft die **Statusleiste** mit der Kurzfassung (nur in einem Block ist sie ausgeblendet, Kapitel „Blöcke“).

**Was zählt als Aufgabe?** Tasks und Notes mit Details. **To-do-Listen** sind normalerweise reine Abhaklisten (wie ein Einkaufszettel) und erscheinen hier nicht. Sie zählen erst als Aufgabe, wenn sie eine **Schätzung**, eine **Deadline**, einen **Termin** oder eine **Priorität / Eisenhower-Einordnung** haben. Die Spalten der Tages-, Wochen- und Monatspläne haben ihre Deadline automatisch.

### By deadline: Was ist wann fällig?

![By deadline: Gruppen nach Fälligkeit, je Zeile Status, Fortschritt, Chips und Map](docs/handbuch/overview-deadline.png)

- **Gruppen:** *Overdue* (überfällig, rot), *Today* (orange), *Tomorrow*, *Next 7 days*, *Later*, *No deadline*. Termine haben ihre eigene Ansicht (**Appointments**, unten).
- **Kopf jeder Gruppe:** Anzahl der Aufgaben · ihre **geschätzte Zeit** · die davon noch **offene Zeit** · **Ø** durchschnittlicher Fortschritt – gezählt wie in der Matrix (unten), die Erklärung steht auch im Tooltip.
- **Jede Zeile:** Status-Symbol · Titel, darunter grau die Herkunft (**↳ Haupttask**, Anzahl Untertasks, wie viel der Schätzung schon aufgeteilt ist) · Fortschrittsbalken · Chips (Deadline, Schätzung, Priorität …) · **↗ map** (abgeleitete Map öffnen) · Name der Map.
- **So liest du es:** Die Zeitsumme bei *Today* und *Tomorrow* sagt, ob die nächsten Tage überhaupt passen. Viel in *Overdue* heißt: Deadlines anpassen oder Arbeit streichen. *No deadline* sammelt, was nie drängt – gut für einen regelmäßigen Blick, ob etwas davon wichtig ist.

### Appointments: Was steht wann an?

- **Alle Termine** (Notes mit *Scheduled*) aller Maps, nach Tag gruppiert: *Past* (vergangen), *Today*, *Tomorrow*, *Next 7 days*, *Later* – innerhalb des Tages nach Uhrzeit.
- **Routinen mit Uhrzeit** (🔁, wöchentlich oder monatlich, z. B. „jeden Dienstag 10:00“) stehen hier ebenfalls – mit ihren Terminen heute und in den nächsten 7 Tagen, nicht an einem freien Tag (🏖). Ein Klick öffnet die Routine. *Nice-to-have*-Routinen sind blasser und blocken keine Zeit. Routinen ohne Uhrzeit, Zeitbudgets und „mehrmals pro Woche“ haben keinen festen Zeitpunkt und fehlen hier; in den Listen der Pläne und unter *By deadline* stehen Routinen weiterhin nicht.
- **Kopf jeder Gruppe:** Anzahl der Termine · die Zeit, die ihre Schätzungen an ihren Tagen **blocken**.
- **By deadline**, **By task** und die **Matrix** zeigen Termine nicht, dort stehen nur Aufgaben. Ein vergangener Termin ist nicht „überfällig“, er ist vorbei – und über einen festen Termin muss man nicht nach wichtig / dringend entscheiden. Hat ein Termin Untertasks, steht er in *By task* blass als Rahmen über ihnen. Dasselbe gilt für die 🔁- und 📌-Einträge der Pläne: Eine Tagesspalte (Wochenplan) oder *Morning / Afternoon / Evening* (Tagesplan), in der nur solche Einträge stehen, ist keine Aufgabe. Schreibst du eigene Einträge dazu, steht die Spalte wieder als Aufgabe da – gezählt werden dann nur diese. Vergessen wird trotzdem nichts: Jeder Tages- und Wochenplan bekommt seine Termine als 📌-Eintrag (Kapitel 8).
- *Hide done* blendet abgehakte Termine aus – so bleiben unter *Past* nur die, die du noch nicht abgehakt hast.

### Termine und Fristen in Outlook übertragen (Windows)

MindMapper kann deine Fristen und Termine in deinen **Outlook-Kalender** schreiben – **nur in diese Richtung**. Was du in Outlook änderst, kommt nie in deine Maps zurück. Eine Browser-App darf Outlook nicht erreichen; deshalb erledigt das ein kleines Windows-Programm (ein PowerShell-Skript), das neben deinen Maps im Projektordner liegt und das **du** startest – von Hand oder, wenn du es einschaltest, stündlich.

**Voraussetzungen**

- Windows und das **klassische Outlook**, eingerichtet mit deinem Konto. Ob du es hast: *Datei → Office-Konto → Info zu Outlook* zeigt eine Versionsnummer (z. B. „Version 2108 … Klick-und-Los“).
- **Nicht** möglich mit dem „neuen Outlook“ (Schalter *Neues Outlook* oben rechts), Outlook im Web oder auf dem Mac – die lassen sich von einem Programm auf dem PC nicht ansteuern.

**Einrichten (einmal)**

1. *Overview → Appointments*, oben rechts **📅 Nach Outlook übertragen…** (der Knopf erscheint nur unter Windows; in der Dropbox-Version geht es anders, siehe unten).
2. Bestätigen. MindMapper legt zwei Dateien in den Projektordner (ein erneuter Klick auf den Knopf ersetzt beide durch die neueste Version):
   - `outlook-sync.ps1` – das Programm. Es ist reiner Text; du kannst es mit jedem Editor öffnen und nachlesen, was es tut.
   - `Outlook-Abgleich.cmd` – startet es per Doppelklick.
3. Projektordner im Explorer öffnen, **Doppelklick auf `Outlook-Abgleich.cmd`**. Beim ersten Mal warnt Windows eventuell („Der Computer wurde durch Windows geschützt“), weil die Datei aus dem Browser kommt: *Weitere Informationen → Trotzdem ausführen*.

**Das Menü**

Nach dem Doppelklick öffnet sich ein schwarzes Fenster mit Planungsordner, Stand des stündlichen Abgleichs, letztem Lauf und:

- **[1] Jetzt abgleichen** (oder einfach Enter) – überträgt alles von Hand und zeigt, was angelegt, geändert und gelöscht wurde.
- **[2] Probelauf** – zeigt nur an, was [1] tun würde. Outlook wird dabei nicht verändert. Gut für den Anfang.
- **[3] Stündlich automatisch abgleichen** ein- bzw. ausschalten (siehe unten).
- **[4] Alle MindMapper-Einträge aus Outlook entfernen** – zeigt sie erst an und fragt nach; schaltet auch den stündlichen Abgleich aus, damit er sie nicht wieder anlegt.
- **[Q]** beendet.

**Was übertragen wird**

| In MindMapper | In Outlook |
|---|---|
| Frist (*Deadline*) | ganztägig, „⏰ Titel“, als *frei* (blockt den Kalender nicht). Erinnerung **eine Woche vorher um 9:00**, danach **am Vortag um 9:00** |
| Termin mit Uhrzeit | ab der Uhrzeit, so lang wie die Schätzung (ohne Schätzung 30 min), als *gebucht*, Erinnerung 15 min vorher |
| Termin ohne Uhrzeit | ganztägig, als *frei*, Erinnerung am Vortag um 9:00 |
| Termin **ganztägig** (optional *bis*) | ganztägig über alle seine Tage, als *gebucht*, Erinnerung am Vortag um 9:00 |

- **Untertasks:** Hat eine Untertask dieselbe Frist wie ihre Haupttask, steht nur die Haupttask in Outlook. Sonst steht die Haupttask im Titel dabei: „⏰ Schreiben (zu: Budget Plan)“.
- **Vergangenes** (auch überfällige, offene Fristen) wird übertragen, aber **ohne Erinnerung**.
- **Nicht übertragen:** Routinen – Serientermine legst du in Outlook selbst an, sonst stünden sie doppelt da. Ebenso erledigte oder verworfene Fristen, verworfene und zurückgestellte Aufgaben, die 📌-Einträge der Pläne (sie verweisen nur auf den Termin) und Konfliktkopien von Maps.
- Jeder Eintrag bekommt die Kategorie **„MindMapper“**, ist als **privat** markiert und hat im Text „Aus MindMapper: *Map*“.
- Outlook kennt nur **eine** Erinnerung je Eintrag. Deshalb setzt ein Lauf nach der Erinnerung eine Woche vorher sie auf den Vortag um – das klappt, wenn das Programm danach noch einmal läuft (stündlich oder von Hand).

**Wie der Abgleich arbeitet**

- Jeder Lauf vergleicht die Maps mit den Outlook-Einträgen der Kategorie „MindMapper“: Neues wird angelegt, Geändertes (Datum, Uhrzeit, Titel, Schätzung) angepasst, was es in MindMapper nicht mehr gibt (gelöscht, erledigt, ohne Datum), entfernt.
- Seine eigenen Einträge erkennt das Programm an einer unsichtbaren Kennung der Note. **Deine anderen Outlook-Termine fasst es nie an** – auch dann nicht, wenn du ihnen von Hand die Kategorie „MindMapper“ gibst.
- **Ändere die übertragenen Einträge in MindMapper, nicht in Outlook.** Eine Änderung in Outlook überschreibt der nächste Lauf; einen in Outlook gelöschten Eintrag legt er wieder an.

**Von Hand übertragen**

Ohne stündlichen Abgleich passiert nur etwas, wenn du `Outlook-Abgleich.cmd` startest und **[1]** wählst. Danach steht Outlook auf dem Stand deiner Maps – bis zum nächsten Mal. Vorher kannst du mit **[2]** nachsehen, was sich ändern würde.

**Stündlich automatisch – was dabei genau passiert**

- **[3]** legt in der **Windows-Aufgabenplanung** eine Aufgabe namens **„MindMapper Outlook-Abgleich“** an – unter deinem Benutzerkonto, ohne Administratorrechte.
- Sie startet **jede Stunde**, solange du angemeldet bist, und tut genau dasselbe wie **[1]**, nur **ohne Fenster**. Läuft Outlook gerade nicht, tut sie nichts (sie startet Outlook nicht von selbst). Nach spätestens 10 Minuten wird sie beendet.
- **Nachsehen und abschalten:** Das Menü zeigt *AN* / *aus* und den letzten Lauf; **[3]** schaltet ab. Oder: Startmenü → „Aufgabenplanung“ → *Aufgabenplanungsbibliothek* → „MindMapper Outlook-Abgleich“. Unter *Aktionen* steht der genaue Befehl, der stündlich ausgeführt wird; dort kannst du die Aufgabe auch deaktivieren oder löschen.
- **Protokoll:** `%LOCALAPPDATA%\MindMapper\outlook-sync.log` – je Lauf eine Zeile mit Zeitpunkt und Anzahlen (z. B. „automatisch: 1 neu, 0 geändert, 0 gelöscht, 13 unverändert“), bei einem Fehler die Fehlermeldung. Keine Titel, keine Inhalte.
- Die Aufgabe gilt **nur für diesen PC**. Liegt der Projektordner in einem Sync-Ordner, kommen die beiden Dateien auch auf deine anderen PCs – dort tun sie nichts, bis du sie startest.

**Deine Daten**

- Das Programm **liest nur** die Maps im Projektordner – es schreibt dort nichts – und **schreibt nur** in deinen Outlook-Kalender.
- Es baut **selbst keine Internetverbindung** auf und schickt nichts an MindMapper, GitHub oder sonst wohin. Es braucht kein Passwort: Es benutzt das Konto, das in deinem Outlook schon eingerichtet ist.
- Wie jeden Termin gleicht **Outlook** die Einträge mit **deinem eigenen Postfach** ab (bei der Arbeit z. B. Exchange) – deshalb erscheinen sie auch auf dem Handy und in Outlook im Web. Weil sie als **privat** markiert sind, sehen Kollegen, für die dein Kalender freigegeben ist, nur „gebucht“ bzw. „privater Termin“, keine Titel.

**Wieder loswerden**

**[4]** im Menü entfernt alle MindMapper-Einträge aus Outlook und schaltet den stündlichen Abgleich aus. Danach die beiden Dateien aus dem Projektordner löschen – sonst bleibt nichts zurück (außer dem Protokoll, siehe oben).

**In der Dropbox-Version (cloud.html)**

Hier liegt der Projektordner nur in deiner Dropbox, nicht auf dem PC. Das Programm könnte von dort weder starten noch die Maps lesen. Deshalb geht es über den **Download-Ordner**, mit einer **Momentaufnahme** deiner Termine:

1. **Einmal:** *Overview → Appointments*, oben rechts **Programm…**. Der Browser lädt zwei Dateien in den Download-Ordner: `outlook-sync.ps1` (das Programm) und `Outlook-Abgleich-Dropbox.cmd` (Starter). Fragt der Browser, ob du sie behalten willst: *Behalten*. Lass beide im selben Ordner – im Download-Ordner, oder verschiebe beide zusammen, z. B. nach *Dokumente*.
2. **So oft du willst, z. B. einmal am Tag:**
   - **📅 Termine für Outlook** – lädt `mindmapper-outlook.json` herunter: die Fristen und Termine aller Maps, so wie sie gerade sind.
   - **Doppelklick auf `Outlook-Abgleich-Dropbox.cmd`**, Enter. Das Programm nimmt die **neueste** `mindmapper-outlook….json` aus dem Download-Ordner (oder aus seinem eigenen Ordner) und gleicht Outlook damit ab. Das Menü zeigt oben, von wann die Momentaufnahme ist.

Unterschiede zur Version mit Ordner auf dem PC:

- Outlook ist so aktuell wie die **letzte Momentaufnahme**. Was du danach änderst (auch auf dem Handy), kommt erst mit der nächsten nach Outlook.
- **Kein stündlicher Abgleich** (kein [3] im Menü) – ohne neue Momentaufnahme gäbe es nichts Neues. Die Erinnerung „eine Woche vorher“ wird beim nächsten Abgleich nach ihr auf den Vortag umgestellt.
- Die Einträge haben die eigene Kategorie **„MindMapper Dropbox“**. So kommen sich ein Projektordner auf dem PC (Kategorie „MindMapper“) und die Dropbox nicht in die Quere: Jeder Abgleich fasst nur seine eigenen Einträge an. **[4]** entfernt entsprechend nur die Einträge „MindMapper Dropbox“.
- Nach einem Abgleich löscht das Programm die **älteren** `mindmapper-outlook….json` im Download-Ordner; die neueste bleibt liegen.
- Die Momentaufnahme enthält nur, was das Programm braucht: je Note die erste Zeile (bei To-do-Listen die Einträge), Datum, Uhrzeit, Schätzung, Status und die Pfeile zwischen Aufgaben – keine Bilder, keine weiteren Texte. Das Programm baut auch hier **keine Internetverbindung** auf und braucht keine Dropbox-Anmeldung.

**Wenn etwas nicht klappt**

- „Outlook ist nicht ansteuerbar“: Es läuft das *neue* Outlook – oder gar keins. Nur das klassische Outlook geht.
- Outlook fragt „Ein Programm versucht, auf … zuzugreifen“: Das ist Outlooks Schutz vor fremden Programmen. Erlauben – oder den Virenschutz aktualisieren, dann fragt Outlook normalerweise nicht.
- Das Fenster schließt sofort oder PowerShell ist gesperrt: Manche Firmen-PCs verbieten Skripte. Dann hilft nur die IT.
- Ohne die App, z. B. für Fortgeschrittene: `powershell -ExecutionPolicy Bypass -File outlook-sync.ps1 -Folder "D:\Planung" -Apply` (ohne `-Apply`: Probelauf).

### By task: Was gehört wozu?

![By task: Haupttasks mit ihren Untertasks und wie viel der Schätzung schon verteilt ist](docs/handbuch/overview-task.png)

- **Haupttasks mit ihren Untertasks** als aufklappbarer Baum (▾ klappt auf und zu), darunter *Other* für alles ohne Untertasks.
- Unter einer Haupttask steht, wie weit ihre Schätzung schon in Untertasks zerlegt ist: „6h of 10h split up“, „sub-tasks 12h > 10h estimated“ (die Untertasks ergeben mehr als geschätzt).
- **So liest du es:** Ein großer, noch nicht aufgeteilter Rest heißt: Hier ist noch unklar, was eigentlich zu tun ist. Der Fortschritt mit **∑** ist aus den Untertasks berechnet (Kapitel 12).

### Workload: Geht die Woche auf?

![Workload, oben: verplant / verfügbar je Woche und Tag, rechts die Zeit für Routinen 🔁 und Termine 📌. Rot: heute (Sonntag, 0 h) liegt schon die überfällige Aufgabe, und am Mittwoch passt der Termin nicht in den Tag](docs/handbuch/overview-workload-1.png)

Die Seite rechnet aus Schätzung, Fortschritt, Deadline und Kapazität, wie voll deine Tage und Wochen sind. Wie genau gerechnet wird, steht in Kapitel 13.

- **Abschnitte:** *Appointment conflicts* (nur wenn es welche gibt) · *Weeks* · *Days* · *Buffer until each deadline* · *Routines* · *Days off*.
- **Jede Zeile:** Bezeichnung · **Balken** · **verplant / verfügbar** (z. B. `26 h / 32 h`) · rechts, was Routinen (🔁) und Termine (📌) schon von der Kapazität genommen haben. **Klick (oder Antippen) auf diese Zahlen** klappt unter der Zeile auf, woraus sie bestehen – ein zweiter Klick klappt es wieder zu, mit der Maus steht es auch im Tooltip: jede Routine mit Uhrzeit und Dauer (bei Zeitbudgets der Tagesanteil, *weekly budget*) und jeder Termin. In der Wochenzeile sind die Routinen zusammengefasst (`Group meeting ×4 – 6h`), die Termine mit ihrem Tag aufgeführt. Die laufende Woche zählt ab heute.
- **Farbe des Balkens:** **grün** = passt, **gelb** = über 85 % verplant, **rot** = mehr Arbeit als Zeit.
- **Puffer:** Für jede Deadline: Passt die **gesamte** bis dahin fällige Arbeit in die Zeit von heute bis dahin? `+6 h` = Luft, `−3 h` = geht so nicht auf, auch wenn die einzelnen Tage noch grün sind. Unter dem Datum stehen die **Haupttasks, die an diesem Tag fällig sind**, mit ihren Stunden – Untertasks (auch aus einer abgeleiteten Map) unter ihrer Haupttask zusammengefasst, Überfälliges bei heute. Ein Klick auf den Namen öffnet die Task; fährst du mit der Maus darüber, siehst du die einzelnen Schritte.
- **Routinen:** jede mit ihrer Regel, der nächsten Fälligkeit und den Stunden pro Woche. *Nice to have*-Routinen sind ausgegraut, sie zählen nicht.
- **Hinweise unten:** „… have no time estimate“ (Aufgaben mit Deadline oder Termin, aber ohne Schätzung) und „… has no deadline“ (geschätzte Arbeit ohne Deadline) lassen sich per Klick aufklappen: Darunter stehen die Notes mit Datum bzw. Stunden und Map, ein Klick auf eine davon öffnet ihre Map und markiert sie.

![Workload, unten: Puffer bis zu jeder Deadline (+ = Luft, − = geht nicht auf), Routinen mit Stunden pro Woche, Urlaub](docs/handbuch/overview-workload-2.png)

- **So liest du es:** Zuerst auf rote Wochen und negative Puffer schauen – dort muss etwas weichen: eine Deadline verschieben, eine Schätzung ehrlicher machen, eine Routine streichen. Die rechte Spalte zeigt, wie viel deiner Zeit schon fest vergeben ist, bevor die erste Projektaufgabe dran ist.

### Set aside: zurückgestellt und verworfen

- Zwei Rubriken: **Deferred** (zurückgestellt – kommt irgendwann, noch ohne Datum) und **Dropped** (verworfen – bleibt mit allem erhalten, was die Aufgabe hatte, zum Nachschlagen).
- Untertasks, die mit ihrer Haupttask beiseitegelegt wurden, stehen nicht einzeln da; du findest sie unter *By task*.
- In *By deadline* und in der Matrix tauchen beide nicht auf. *Hide done* blendet in den anderen Ansichten auch verworfene Aufgaben aus.
- Klick auf eine Zeile öffnet die Map. Willst du eine zurückgestellte Aufgabe angehen, gib ihr eine Deadline – dann ist sie wieder offen.

### Estimates: Wie gut schätze ich?

Vergleicht Schätzung und Ist-Zeit (Kapitel 4). Oben wählst du den **Zeitraum**: *Alles*, *Letzte 30 Tage*, *Letzte 3 Monate*, *Letzte 12 Monate* oder *Dieses Jahr* – so siehst du, ob du besser wirst. Maßgeblich ist der Tag, an dem ein Schritt erledigt wurde (gespeichert seit dem 28.10.2026; davor abgehakte Tasks nehmen das Ende ihres letzten Stoppuhr-Laufs). Schritte ganz ohne Datum zählen nur bei *Alles* – wie viele das sind, steht oben. Bei den Projekten bleiben laufende immer sichtbar, abgeschlossene nur, wenn sie im Zeitraum fertig wurden. Die Auswahl gilt, solange die App offen ist, und wird nirgends gespeichert.

Zwei Teile, die nie zusammengezählt werden:

- **Schritte nach Tag:** alle **erledigten Tasks ohne Untertasks**, die eine Schätzung und eine Ist-Zeit haben – bei Projekten also die einzelnen Schritte (Probenpräparation, Messung …), nicht das Projekt selbst.
  - Gruppiert nach **Tags**. Ein Schritt zählt auch unter den Tags seiner Haupttask(s) – auch in einer abgeleiteten Map. Hat dein Projekt den Tag `#MoS2`, siehst du in der Zeile *MoS2* alle seine Schritte.
  - Spalten: **n** (Anzahl), **Geschätzt** und **Ist** (Summen), **Σ-Faktor** = Ist ÷ geschätzt aus den Summen (große Aufgaben wiegen mehr), **Median** = mittlerer Faktor der einzelnen Schritte (ein Ausreißer verzerrt nicht), **Getroffen** = Anteil innerhalb ±25 %. *1,5×* heißt: hat anderthalbmal so lange gedauert wie geschätzt.
  - Ein Schritt mit zwei Tags steht in beiden Zeilen – die Tag-Zeilen also nicht addieren. Die Zeile **Alle** zählt jeden Schritt genau einmal.
  - Klick auf eine Zeile klappt ihre Schritte auf; ein Klick auf einen Schritt öffnet ihn. Zeilen mit weniger als 5 Schritten sind grau – noch wenig aussagekräftig.
  - Verglichen wird mit der **Schätzung zu Beginn**, nicht mit einer später korrigierten.
- **Projekte:** jede Haupttask (ganz oben) mit Untertasks: **anfangs geschätzt → Schritte geplant → Ist**, z. B. `20h → 32h → 41h`. So siehst du, ob das Projekt schon beim Planen der Schritte gewachsen ist (20 → 32) oder erst beim Ausführen (32 → 41).
  - Darunter: wie viele Schritte erledigt und wie viele davon erfasst sind. Die Ist-Summe ist erst vollständig, wenn jeder Schritt eine Ist-Zeit hat – bis dahin steht beim Faktor **bisher**.
  - Hat kein Schritt eine Ist-Zeit, aber das Projekt selbst, zählt diese als Gesamtzeit.
  - Laufende Projekte stehen oben, abgeschlossene darunter; verworfene fehlen.
- **Worauf achten:** Gezählt wird nur, wofür du eine Ist-Zeit eingetragen hast. Tags einheitlich schreiben (die Vorschläge im Panel helfen) – nachträglich vergebene Tags zählen sofort mit, alles wird beim Öffnen neu berechnet und nichts gespeichert.

### Matrix: Wichtig oder nur dringend? (nur Eisenhower)

![Matrix: Kreisfläche = Schätzung, Innenkreis = Fortschritt, Untertasks im Rahmen ihrer Haupttask](docs/handbuch/overview-matrix.png)

- Die vier Quadranten mit den Aufgaben als **Kreisen**. Die Kopfzeile jedes Quadranten zeigt z. B. `3 Aufgaben · 7h geschätzt · 2h 7m offen`: **3** Aufgaben, ihre Schätzungen **zusammen 7 h**, davon nach dem bisherigen Fortschritt **noch 2 h 7 min offen**. Eine Haupttask zählt mit ihrem **ganzen Aufwand** (Untertasks eingerechnet), auch wenn die Untertasks woanders stehen – bei einer anderen Frist oder in der abgeleiteten Map. Nichts zählt doppelt: Steht eine Untertask in derselben Gruppe wie ihre Haupttask, zählt sie nicht noch einmal. Erledigte Aufgaben zählen nur mit, wenn *Hide done* aus ist. Fährst du mit der Maus darüber, steht die Erklärung dort.
- **Kreisfläche** = geschätzter Aufwand (gestrichelt = keine Schätzung), **Innenkreis** = Fortschritt. Große Kreise stehen vorne – aufgeblähte Aufgaben fallen so auf.
- **Oranger Rand:** Deadline in höchstens 3 Tagen; **roter Rand:** Deadline überschritten; **„!“:** Puffer bis zur Deadline zu knapp (rot = negativ, orange = unter 10 %).
- **Einordnen per Ziehen:** Kreis in einen Quadranten ziehen; zurück in **Not classified** hebt die Einordnung auf. Klappt auch für Maps, die gerade nicht offen sind. Der farbige Punkt an nicht eingeordneten Aufgaben zeigt ihre alte Stufe – nur als Erinnerung.
- **Untertasks** werden im Kontext ihrer Haupttask beurteilt: Sie stehen immer im Quadranten der obersten Haupttask, zusammen mit ihr in einem Rahmen (tiefere Ebenen flach darin). Ihre **eigene Einordnung** zeigt die Farbe des Kreises und das kleine **2×2-Symbol**; Klick darauf öffnet die Auswahl. Innerhalb des Rahmens stehen sie nach eigener Einordnung sortiert. Gezogen wird nur die Haupttask – der ganze Rahmen wandert mit, die Untertasks behalten ihre eigene Einordnung. Filter und Chips auf der Map zeigen bei Untertasks diese relative Einordnung.
- `Ctrl+Z` bzw. **Rückgängig** in der Matrix nimmt die letzte Einordnung zurück. Klick auf einen Kreis öffnet die Note.
- **So liest du es:** Viele große Kreise in *Urgent only* heißt: Dringendes frisst die Zeit für Wichtiges. Ein voller Quadrant *Important only* ohne Fortschritt zeigt, was ständig verschoben wird.

### Statusleiste: die Kurzfassung

Unten am Rand steht immer, z. B.: `Today 6 h / 8 h · Week 26 h / 40 h · Buffer +6 h · 📌 conflict Thu 5 Nov · 2 without estimate`

![Statusleiste: links die offene Map, rechts die Auslastung](docs/handbuch/statusleiste.png)

- **Today / Week:** verplant / verfügbar für heute und diese Woche. *Today off 🏖* an einem freien Tag.
- **Buffer:** der Puffer der **knappsten** Deadline – fährst du mit der Maus darüber, steht dort, welche es ist.
- **📌 conflict:** Ein Termin passt nicht in die freie Zeit seines Tages.
- **without estimate:** so viele Aufgaben mit Deadline oder Termin haben keine Schätzung und zählen deshalb nicht. **Klick genau auf diesen Teil** öffnet die Workload-Seite mit der Liste dieser Notes (aufgeklappt) – ein Klick auf einen Eintrag springt zur Note. Ein Klick auf den Rest der Statusleiste öffnet die Workload-Seite wie gewohnt.
- **Rot** wird die Leiste bei Überlast, negativem Puffer oder einem Konflikt. **Klick** öffnet die Workload-Seite.
- Nach jeder Änderung meldet sie kurz die Auswirkung, z. B. `Plan: Week 44: 34 h → 38 h of 40 h`.

### Bedienung des Fensters

- Suche, Typ-, **Tag-**, Status- und Prioritätsfilter, **Hide done**. Der Tag-Filter (*Any tag*) bietet die Tags an, die in den Aufgaben tatsächlich vorkommen, und wirkt in *By deadline*, *By task*, *Appointments*, *Set aside* und der Matrix. Klick auf eine Zeile öffnet die Map und markiert die Note; **↗ map** öffnet eine abgeleitete Map.
- **Fenster verschieben und skalieren** (am PC): an der Kopfzeile ziehen = verschieben; an den Rändern oder der Ecke unten rechts ziehen = Größe ändern. Doppelklick auf die Kopfzeile stellt Standardposition und -größe wieder her. Am Handy füllt die Overview den Bildschirm.

## 12. Haupt- und Untertasks

- Ein **Pfeil von Task A auf Task B** macht B zur Untertask von A (beliebig tief). Nur Tasks zählen als Untertasks – hängen an einer Task noch einfache Notes, macht Rechtsklick → **Make tasks (with notes below)** sie mit einem Klick zu Tasks (siehe Kapitel 5).
- Die Tasks einer **aus A abgeleiteten Map** sind ebenfalls Untertasks von A.
- **Deadline:** Eine Untertask ist spätestens zur Deadline ihrer Haupttask fällig. Wird eine Task zur Untertask (neuer Pfeil, neue Task in der abgeleiteten Map), übernimmt sie die Deadline der Haupttask, wenn sie keine eigene hat. Eine frühere ist erlaubt, eine spätere wird auf die der Haupttask zurückgesetzt (Hinweis in der Statusleiste). Der Datumswähler im Panel geht nur bis zur Deadline der Haupttask, und das Chip-Menü bietet sie als Schnellwahl **Deadline of the main task** an.
  - **Haupttask verschoben:** Untertasks, die dieselbe Deadline hatten wie die Haupttask (oder keine), wandern mit – früher und später. Untertasks mit eigener, früherer Deadline behalten sie; nur wenn die Haupttask davor rückt, rücken sie mit. Wird die Deadline der Haupttask **gelöscht**, verlieren auch die mitgewanderten Untertasks ihre.
  - **Abgeleitete Maps** folgen genauso: Änderst du die Deadline von A, werden die Tasks der aus A abgeleiteten Map im Hintergrund angepasst (Hinweis in der Statusleiste).
  - Die Deadline einer Untertask kannst du jederzeit **löschen** (× im Panel oder Chip-Menü → *Clear*) – sie bleibt dann leer, bis du eine neue setzt. Untertasks mit Termin (Scheduled) statt Deadline bleiben unberührt.
- **Zeitaufwand:** Die Schätzung der Haupttask ist der **Gesamtaufwand**, die Untertasks teilen ihn auf. Was noch nicht aufgeteilt ist (z. B. 10 h geschätzt, Untertasks zusammen 6 h → 4 h), wird bei der Haupttask mit ihrer Deadline eingeplant. Nichts wird doppelt gezählt. Am ⏱-Chip der Haupttask siehst du, wie weit sie aufgeteilt ist:
  - `6h ∑` (kursiv, gestrichelt): Die Haupttask hat **keine eigene Schätzung**; angezeigt wird die Summe der Untertasks. Sie wächst und schrumpft mit, gespeichert wird nichts.
  - `10h (6h ∑)`: eigene Schätzung 10 h, davon 6 h auf Untertasks verteilt – 4 h sind noch nicht aufgeteilt. Im Panel steht das als Hinweis unter *Estimate*.
  - `10h ∑`: Die Schätzung ist vollständig auf Untertasks verteilt.
  - Ergeben die Untertasks **mehr** als die Schätzung der Haupttask, wird diese automatisch auf die Summe **angehoben** (Hinweis in der Statusleiste) – auch wenn die Untertasks in einer abgeleiteten Map liegen. Werden die Untertasks später kleiner, bleibt die Schätzung der Haupttask, wie sie ist.
- Eine Task mit Untertasks zeigt ihren Fortschritt **berechnet**, erkennbar am **∑**: nach Stunden gewichtet (Untertasks ohne Schätzung zählen wie der Durchschnitt der anderen), der noch nicht aufgeteilte Rest zählt als nicht begonnen, *Done* = 100 %. Dieser Wert ist nicht von Hand verstellbar.

## 13. Auslastung und Puffer

MindMapper berechnet aus **Schätzung**, **Fortschritt** und **Deadline**, wie viele Stunden pro Tag und Woche verplant sind:
- Der **Restaufwand** (Schätzung × (1 − Fortschritt)) wird auf die Planungstage (Tage mit Kapazität) von heute bis zur Deadline verteilt, gewichtet nach den Stunden des Tages. Überfälliges zählt auf heute.
- **Verfügbar** ist pro Planungstag: Stunden des Tages (Werktag oder Wochenende) − freie Zeit − Termine an dem Tag − Tagesanteil der Wochenbudgets. Heute zählt als ganzer Tag.
- In der Workload-Seite steht **links die eingeplante, rechts die verfügbare Zeit** – für jeden Tag und jede Woche (ab heute). Wie die Seite zu lesen ist: Kapitel 11.
- **Puffer:** Für jede Deadline wird geprüft, ob die **gesamte** bis dahin fällige Arbeit in die verfügbare Zeit von heute bis zur Deadline passt („Until Fri 23 Oct: 26 h / 32 h → +6 h“). Ein negativer Puffer heißt: Die Planung geht so nicht auf – auch wenn die einzelnen Tage gleichmäßig verteilt noch passen.
- **Statusleiste** unten: `Today 6 h / 8 h · Week 26 h / 40 h · Buffer +6 h` – wie sie zu lesen ist, steht in Kapitel 11.
- Im Panel einer Note zeigt **Workload**, was diese Note zur Woche beiträgt und wie viel Puffer bis zu ihrer Deadline bleibt.
- **Termine** (Scheduled) sind keine Projektarbeit: Wie Routinen ziehen sie ihre Schätzung von der **Kapazität ihres Tages** ab (Workload-Seite: `−2 h 📌`). Damit sinkt auch der Puffer aller späteren Deadlines. Abhaken ändert daran nichts, vergangene Termine zählen nicht mehr. Ein **ganztägiger** Termin nimmt seine Tage ganz heraus – wie Urlaub, aber als Termin angezeigt (Kapitel 4).
- **Terminkonflikt:** Passt ein Termin nicht in die freie Zeit seines Tages (Urlaubstag, Tag mit 0 h, Tag schon voll mit Routinen/Terminen), wird das rot gemeldet: in der Statusleiste (`📌 conflict …`), oben auf der Workload-Seite und im Panel der Note.
- Notes mit Deadline oder Termin, aber ohne Schätzung zählen nicht – sie werden als „without estimate“ gemeldet.
- **Kapazität:** Panel bei leerer Auswahl → **Planning capacity**: *Hours / work day*, *Hours / weekend day* und die Arbeitstage (nicht angehakte Tage = Wochenendtage; 0 h = dort wird nichts eingeplant). Standard: 8 h Mo–Fr, 0 h am Wochenende.
- Die Kapazität wird **pro Projektordner** in `mindmapper.settings.json` gespeichert. So kann ein Ordner die Freizeit planen (z. B. 3 h werktags, 8 h am Wochenende) und ein anderer Ordner die Arbeitszeit (8 h werktags, 0 h am Wochenende). Ohne geöffneten Ordner gilt die Einstellung des Browsers.
- Arbeit wird auf alle Tage mit Kapazität bis zur Deadline verteilt, gewichtet nach den Stunden des Tages.

## 14. Routinen und Urlaub

Regelmäßige Aufgaben sind normale Notes mit einer Regel – am besten gesammelt in einer Map „Routines“. Im Panel unter **Repeat**:

| Art | Beispiel |
|---|---|
| **Weekly / every n weeks** | Wochenmeeting jeden Di 10:00; alle 2 Wochen donnerstags |
| **Monthly (day of month)** | am 15. jedes Monats |
| **Monthly (n-th weekday)** | jeden 1. Montag, letzten Freitag |
| **Time budget per week** | Studentenbetreuung 5 h pro Woche |
| **Several times per week** | Rhythmus-Übungen 3× pro Woche je 30 min (ohne feste Tage) |
| **Day(s) off / vacation** | Urlaub vom 23.12. bis 06.01. |

- Die **Dauer** (bzw. Stunden pro Woche, bei *Several times per week* die Dauer **pro Mal**) ist das Feld **Estimate**. Optional **from / until**.
- Routinen ziehen ihre Zeit von der **Kapazität** ab; neue Tages- und Wochenpläne bekommen sie als abhakbaren Eintrag (🔁), bestehende beim nächsten Öffnen (ab heute). Verpasste Termine werden nicht übertragen.
- **Urlaub:** *Estimate* leer = ganzer Tag frei (keine Kapazität, Termine entfallen, 🏖 im Plan); *Estimate* z. B. `4h` = halber Tag frei.
- Übersicht: **Overview → Workload** mit den Listen *Routines* und *Days off*.

### Kategorien und Nice-to-have-Routinen

- **Kategorie zuweisen:** Unter *Repeat* gibt es die Auswahl **Category** – eine vorhandene Kategorie oder **New category…** (Name eintippen, fertig).
- **Kategorien verwalten:** Panel, wenn nichts markiert ist → Abschnitt **Routine categories**: Name, **Emoji** (Knopf ☺, Rechtsklick entfernt es), Häkchen **nice to have**, × löscht (die Routinen bleiben, nur ohne Kategorie). Gespeichert **pro Projektordner** in `mindmapper.settings.json` – Arbeits- und Privatordner haben eigene Kategorien.
- **Nice to have:** Routinen einer Kategorie mit diesem Häkchen werden **nicht auf die Kapazität angerechnet** – sie sind eine Art automatische To-do-Liste für Dinge, die schön wären, aber keine Zeit blocken sollen. Sie stehen trotzdem in den Plänen und werden abgehakt, zur Motivation und für die Serie. Auf der Workload-Seite erscheinen sie ausgegraut („nice to have, zählt nicht“). Eine Routine ohne *Estimate* zählt ebenfalls nichts, weil es nichts abzuziehen gibt.
- **Farbe des 🔁 im Plan:** **blau** = die Routine zieht Zeit von der Kapazität ab, **orange** = nice to have. Die Farbe ist auf PC und Handy gleich (die Emoji-Schriften der Systeme unterscheiden sich sonst).
- **Zettel im Wochenplan:** Routinen ohne feste Tage (*Time budget per week*, *Several times per week*) stehen im Wochenplan auf einer Liste je Kategorie, z. B. „🥁 Bandprobe“ mit „Rhythmus (30m)“ ×3 – ein Kästchen pro Mal. Routinen ohne Kategorie stehen in **Routines this week**. Routinen mit festen Tagen bleiben in der Tagesspalte.
- Ändert sich etwas (Anzahl pro Woche, andere Kategorie, Kategorie umbenannt oder gelöscht), passt sich der Wochenplan beim nächsten **Öffnen** an (ab heute): fehlende Kästchen kommen dazu, überzählige **offene** verschwinden, abgehakte bleiben.

### Verlauf und Serie

- Im Panel einer Routine (unter *Repeat*) und auf der Workload-Seite steht, wie es in den **letzten 8 Wochen** lief (älteste links): **▣** erledigt · **□** verpasst · **◌** diese Woche, noch offen · **·** keine Einträge. Dazu die **Serie**, z. B. „4 Wochen in Folge“.
- Gezählt wird, was in den Plänen abgehakt ist: Eine Woche ist **erledigt**, wenn alle ihre Einträge dieser Routine abgehakt sind (bei „3× pro Woche“ alle drei Kästchen).
- **Gut zu wissen:** Wochen ohne Wochen- bzw. Tagesplan zählen nicht – weder als erledigt noch als verpasst (sie unterbrechen auch keine Serie). Ein **gelöschter** Eintrag („fällt diese Woche aus“) zählt nicht als verpasst. Die laufende Woche zählt erst, wenn sie erledigt ist.

## 15. Views und Auto-Layout

- Toolbar **Views** (oder Rechtsklick → **Show as**) zeigt die Map automatisch als **Tree**, **Radial mind map**, **Bubble map** oder **Treemap**. Grundlage sind die Pfeile (A → B: B ist Kind von A) und Gruppen.
  - Größe = geschätzte Zeit, Farbe = Status. Klick (bzw. Antippen) auf ein Element springt zur Note – praktisch, um in großen Maps schnell an eine Stelle zu kommen.
  - **Zoomen:** Mausrad, die Knöpfe **− / +** oben oder zwei Finger; **Fit** zeigt wieder alles. Verschieben durch Ziehen.
- **Auto-layout:** Rechtsklick auf eine Note → **Auto-layout sub-notes**, auf die Fläche → **Auto-layout whole map**, oder **Apply to map** im Views-Dialog. Ordnet die echten Notes als Baum oder radial an – `Ctrl+Z` macht es rückgängig.

## 16. Dateien und Bilder

- **Bilder** per Drag & Drop, `Ctrl+V` oder **Insert → Image…**. Sie werden in der Map gespeichert.
  - **Zuschneiden:** Bei **Insert → Image…** (und bei 📷 / 🖼️ in Blöcken und Bildern im Tagebuch) öffnet sich vor dem Einfügen ein Fenster mit einem Rahmen über dem Bild. Ecken und Kanten ziehen, den Rahmen innen verschieben oder auf dem Bild einen neuen Rahmen aufziehen – mit Maus, Stift oder Finger. Seitenverhältnis **Frei**, **1:1**, **4:3**, **3:4**, **16:9**; **Ganzes Bild** setzt den Rahmen zurück. **Einfügen** (oder `Enter`) übernimmt den Ausschnitt; wer nichts ändert, bekommt das ganze Bild. Bei mehreren Bildern kommt das Fenster für jedes einzeln – **Überspringen** lässt eines weg, **Restliche ohne Zuschneiden** fügt den Rest direkt ein. Mit `Ctrl+V` oder Drag & Drop eingefügte Bilder kommen ohne Fenster.
  - Ein Bild, das schon auf der Map liegt: Rechtsklick → **Crop image…** (*Bild zuschneiden…*). Der Ausschnitt bleibt gleich groß und an seiner Stelle, die Note wird kleiner. Das Original wird nicht aufgehoben – `Ctrl+Z` holt es zurück.
  - **Drehen** (Bilder und Emoji-Notes): Über einem markierten Bild sitzt ein runder Griff – ziehen dreht das Bild um seine Mitte (rastet bei 0°, 90°, 180°, 270° ein; mit `Shift` in 15°-Schritten). Oder Rechtsklick → **Rotate** → 90° nach rechts / links bzw. **Straighten** (gerade stellen). Am Handy: Bild antippen, dann mit **zwei Fingern** drehen und gleichzeitig größer / kleiner ziehen.
- **Andere Dateien** (Excel, Word, PDF, …) auf die Fläche ziehen oder **Insert → File…**: Die Datei wird in den Unterordner `Assets/` des Projektordners kopiert, die Note verweist darauf.
  - Öffnen per Klick auf das Symbol, ↗ oder `Ctrl+Klick`. PDF, Text, Bilder usw. öffnen im Browser, alles andere wird heruntergeladen.
  - Rechtsklick: **Open file ↗**, **Replace file…**, **Show file path**. Löschen der Note löscht die Datei nicht.
- **Audio-Notizen:** Rechtsklick auf die Fläche oder **Insert → Audio recording…** (*Audioaufnahme…*). Beim ersten Mal fragt der Browser, ob er das Mikrofon benutzen darf. Ein Fenster zeigt die Zeit und einen Pegel, damit man sieht, dass das Mikrofon etwas hört. **❚❚ Pause** hält an, **● Weiter** nimmt weiter auf, **■ Stopp und speichern** legt die Notiz an. **Abbrechen** verwirft die Aufnahme, ab 3 Sekunden mit Rückfrage.
  - Die Aufnahme wird als Datei in `Assets/` gespeichert (z. B. `Aufnahme 2026-11-13 14-32.webm`) – wie bei den anderen Dateien, nicht in der Map. Eine Minute sind etwa ein halbes Megabyte. Deshalb braucht es einen offenen Projektordner, in der Dropbox-Version liegt sie im Dropbox-Ordner. Klappt das Speichern nicht, bietet MindMapper die Aufnahme zum Herunterladen an.
  - In der Notiz: **▶** spielt ab, **❚❚** hält an, ein Klick auf den dünnen Balken springt an diese Stelle. Darunter steht die Länge bzw. die Zeit beim Abspielen. Es läuft immer nur ein Ton auf einmal. Den Titel kannst du wie bei jeder Note ändern; **↗** oder `Ctrl+Klick` öffnet die Datei selbst.
  - Hineingezogene Audiodateien (MP3, M4A, WAV, OGG …) bekommen denselben Abspielknopf.
  - **Löschen:** Beim Löschen einer Audio-Notiz fragt MindMapper: **Nur die Notiz** (die Aufnahme bleibt in `Assets/`) oder **Notiz und Aufnahme**. Benutzt noch eine andere Notiz dieselbe Aufnahme, in dieser oder einer anderen Map, bleibt sie erhalten. `Ctrl+Z` bringt Notiz *und* Aufnahme zurück, solange MindMapper offen bleibt. Ausschneiden (`Ctrl+X`) fragt nicht – das ist ein Verschieben.
- **Assets aufräumen:** Unten in der Seitenleiste *Project* → **🧹 Assets aufräumen…**. MindMapper durchsucht alle Maps (auch noch nicht geschriebene Änderungen), Konfliktkopien und Tagebücher und listet die Dateien in `Assets/`, auf die nichts mehr zeigt – mit Größe, Datum und **↗** zum Ansehen. Die angehakten löscht **Ausgewählte Dateien löschen…** nach einer Rückfrage. Lässt sich eine Map nicht lesen, steht das als Warnung da und nichts ist vorab angehakt – eine Datei könnte ja dort noch benutzt werden.

### Zeichnen auf Bildern und Notes

- **Formen** (Linie, Pfeil, Doppelpfeil, Rechteck, abgerundetes Rechteck, Ellipse, Dreieck, Raute) zeichnest du im Stift-Modus: Toolbar **✍ Pen** (oder `P`) → in der Palette **Formen** – Details im nächsten Abschnitt. **Text ohne Rahmen** hat ein eigenes Werkzeug: **T Text** bzw. `Shift+T` (siehe unten).
- Zeichnungen liegen über allen Notes. Anklicken kann man sie nur auf ihrer Linie (oder ihrer Füllung) – das Bild darunter bleibt klickbar.
- **Verankert** (wie ein Bild „mit Text verschieben“ in Word – eine Einstellung, kein Pfeil): Wer über einer Note oder einem Bild zu zeichnen beginnt, verankert die Zeichnung daran. Wird die Note verschoben oder vergrößert, wandert und skaliert die Zeichnung mit. Verschiebst du die Zeichnung selbst, bleibt sie verankert und hat nur einen neuen Platz auf der Note. Wird die Note gelöscht oder in eine andere Map verschoben, geht die Zeichnung mit.
- **`Ctrl+G`** verankert wie Gruppieren in Inkscape: Zeichnung(en) und genau eine Note / ein Bild auswählen → die Zeichnungen hängen an dieser Note. Sind nur Zeichnungen ausgewählt, hängen sie an der Note darunter (an der ihre Mitte liegt, sonst an der, die sie am meisten überdeckt – z. B. ein Pfeil, der auf eine Note zeigt). Ist **nur eine Note** ausgewählt, verankert `Ctrl+G` alle freien Zeichnungen, die auf ihr liegen. **`Ctrl+Shift+G`** löst sie wieder (bei ausgewählten Notes: alle Zeichnungen, die an ihnen hängen).
- Beim Verschieben oder Vergrößern einer Note rastet sie nicht an ihren eigenen verankerten Zeichnungen ein – die wandern ja mit.
- **Nicht verankert** (beim Zeichnen `Alt` halten, oder **Detach**): Die Zeichnung bewegt sich nur, wenn sie selbst ausgewählt ist – auch eine Gruppe nimmt sie nicht mit.
- Panel bzw. Rechtsklick: Form, **Anchor to the note below** / **Detach**, Linienfarbe und -stärke, Strichart, Füllung (Rechteck / Ellipse), Deckkraft. Die nächste Zeichnung übernimmt die zuletzt eingestellte Farbe und Stärke.

### Freihand mit Stift (Tablet) oder Maus

- Toolbar **✍ Pen** (oder Taste `P`) schaltet Freihand ein – und es bleibt an, bis du es wieder ausschaltest (**✍ Pen**, `P`, `Esc` oder **✕** in der Palette). Unter der Toolbar erscheint eine kleine **Palette**: **✏️ Stift**, **🖍️ Textmarker**, **Formen**, **🧽 Radierer**, **◌ Lasso**, dazu Farben (der bunte Kreis: eigene Farbe) und drei Stärken. Die Einstellungen merkt sich der Browser.
- **Stift schreibt, Finger navigieren:** Mit dem Stift (oder der Maus) schreibst und zeichnest du – auch über Notes und Bilder hinweg. Mit den Fingern verschiebst und zoomst du die Map wie immer. Solange der Stift den Bildschirm berührt oder knapp darüber ist, zählen Berührungen nicht – die Hand kann also aufliegen.
- **Mit dem Finger zeichnen (Handy, Tablet ohne Stift):** In der Palette ganz vorne **☝️ Finger** antippen. Dann zeichnet **ein Finger**, mit **zwei Fingern** verschiebst und zoomst du die Map weiter. Setzt du den zweiten Finger kurz nach dem ersten auf, wird der gerade begonnene Strich verworfen – daraus wird ein normales Zoomen; ein schon längerer Strich bleibt. Noch einmal **☝️ Finger** antippen: Finger verschieben wieder die Map, nur Stift oder Maus zeichnen. Die Wahl merkt sich der Browser. Ist ein Stift in der Nähe, gilt weiter die Handballen-Erkennung: Berührungen zählen dann nicht. Der Knopf erscheint nur auf Geräten mit Touchscreen.
- **Handschrift in Text umwandeln (Tablet mit Stift):** Die Schrifterkennung des Tablets (z. B. „S Pen zu Text“) funktioniert in Notes, sobald die Note im **Bearbeiten-Modus** ist (Doppeltippen) – dann einfach mit dem Stift in die Note schreiben. Freihand (**✍ Pen**) muss dafür aus sein, sonst wird der Stift zur Zeichnung. Die Erkennung ist nur frei, solange eine Note bearbeitet wird **und** der Stift in der Nähe ist (er berührt den Bildschirm oder schwebt darüber). Finger verschieben und zoomen die Map auch beim Schreiben wie gewohnt; auf der übrigen Map bleibt die Erkennung aus, damit Stift und Finger dort zeichnen, verschieben und zoomen.
- **✨ Formerkennung** (beim **✏️ Stift**, standardmäßig an): Zeichne grob eine Linie, einen Kreis, ein Rechteck, ein Dreieck oder eine Raute und halte den Stift am Ende **kurz still** (etwa eine halbe Sekunde) – der Strich wird zur sauberen Form, beim Loslassen bleibt sie. Fast waagrechte oder senkrechte Linien werden ganz gerade. Ohne Stillhalten bleibt der Strich, wie du ihn geschrieben hast. Stört es, schaltet **✨ Formen** in der Palette die Erkennung aus (und wieder an). Kleine Striche (Buchstaben) werden nie umgewandelt.
- **Formen – Prinzipskizzen:** In der Palette **Formen** wählen, daneben die Form: Linie, Pfeil, Doppelpfeil, Rechteck, abgerundetes Rechteck, Ellipse, Dreieck oder Raute. Dann ziehen – in Farbe und Stärke der Palette. **┄ Gestrichelt** zeichnet gestrichelte Linien, **◧ Gefüllt** füllt Flächen durchscheinend in der Linienfarbe. Der Freihand-Modus bleibt an, die nächste Form ziehst du gleich hinterher. `Shift` beim Ziehen: Quadrat / Kreis.
  - **Enden rasten ein:** Anfang und Ende einer Linie springen auf das **Ende einer anderen Linie**, wenn du in seine Nähe kommst – so schließen Ecken und Rahmen sauber. Ein kleiner **Kreis** zeigt, wo die Linie einrastet; mit Maus und Stift siehst du ihn schon beim Darüberfahren.
  - **▦ Raster** (in der Palette, bei Formen und beim Text-Werkzeug): Linien und Texte rasten am Raster der Map ein – es ist dasselbe Raster wie *Snap to grid* und wird angezeigt. Das Einrasten an Linienenden geht vor.
  - **`Shift`** beim Ziehen: Linien in 45°-Schritten (waagrecht, senkrecht, diagonal).
  - **`Ctrl`** (Mac: `Cmd`) halten: Dieser Punkt rastet **nicht** ein – weder am Raster noch an Linienenden; so setzt du einen Punkt auch zwischen die Rasterpunkte. Es gilt für Anfang und Ende einzeln (nur beim Loslassen gehalten: nur das Ende ist frei). Beim Text-Werkzeug setzt `Ctrl` den Text frei, ohne Raster. Am Handy ohne Tastatur: **▦ Raster** kurz ausschalten.
  - Jede Form ist eine eigene Zeichnung: einzeln auswählen, verschieben, löschen; im Panel Form, Farbe, Stärke, Strichart und Füllung. Der **🧽 Radierer** entfernt eine Form als Ganzes, sobald er ihre Linie berührt. Über einer Note oder einem Bild begonnen, ist sie daran verankert.
- **Text ohne Rahmen – ein eigenes Werkzeug:** Toolbar **T Text** (oder `Shift+T`; im Block der **T**-Knopf in der Leiste) und dann dorthin klicken bzw. tippen, wo der Text stehen soll – ein Text ohne Rahmen und Hintergrund, z. B. eine Beschriftung in einer Skizze. Er beginnt **oben links**, wie auf Papier. Solange das Werkzeug bereit ist, zeigt die Palette unter der Toolbar seine Farben, die Größe (Klein / Mittel / Groß) und **▦ Raster**; die Einstellungen merkt sich der Browser. **Nach dem einen Text ist das Werkzeug wieder aus** – ein Klick auf einen Text verschiebt ihn dann einfach, statt einen neuen anzulegen. `Esc` (oder noch einmal **T Text**) bricht ab, ohne einen Text zu setzen. Ist der Stift-Modus an, schaltet **T Text** ihn aus. Leer gelassen, verschwindet der Text wieder. Danach ist er eine normale Note: verschieben, Größe, Schrift und Farbe im Panel.
- **◌ Lasso:** Eine Schlinge um das ziehen, was du bearbeiten willst – Schrift, Formen, Notes, Bilder. Gefangen ist, was mit seiner Mitte (Schrift: mit dem größten Teil) in der Schlinge liegt. Dann **ziehen** verschiebt alles zusammen – von **jeder Stelle im Rahmen** aus, auch aus den Lücken zwischen den Strichen, mit Maus, Touchpad, Stift oder Finger (der Finger verschiebt dort die Auswahl, nicht die Map) –, die **Ecke** ändert die Größe, **🗑 Löschen** in der Palette (oder `Entf`) löscht. Eine neue Schlinge außerhalb fängt neu. Der Stift-Modus bleibt dabei an.
- **Druck:** Mit einem drucksensitiven Stift wird der Strich bei leichtem Druck dünner, bei festem Druck voll breit. Der Textmarker ist immer gleich breit und durchscheinend; was du mit ihm übermalst, bleibt lesbar.
- **Radieren:** In der Palette **🧽 Radierer** wählen und über die Striche fahren – es verschwinden ganze Striche. **Automatisch:** Das Radiererende eines Stifts (Windows) und die **Seitentaste** des Stifts (z. B. S Pen) radieren, solange du sie benutzt; danach schreibt der Stift wieder.
- **Ein Wort, eine Skizze = eine Zeichnung:** Striche, die du dicht beim vorherigen und mit demselben Stift setzt, landen in derselben Freihand-Zeichnung. So verschiebst, kopierst oder löschst du ein Wort oder eine Skizze als Ganzes. Andere Farbe oder Stärke, weiter weg oder auf einer anderen Note: eine neue Zeichnung.
- **Verankert** wie alle Zeichnungen: Beginnst du auf einer Note oder einem Bild (z. B. Noten, ein Foto), hängt die Schrift daran und wandert und skaliert mit. `Alt` beim ersten Strich (Maus): nicht verankert.
- **Rückgängig:** Jeder Strich ist ein Schritt (`Ctrl+Z` bzw. ↶), ein Radier-Zug ebenso.
- **Bearbeiten:** Freihand ausschalten, dann die Schrift antippen oder anklicken (auf der Linie). Im Panel: Farbe, Stärke, Deckkraft, Anker; Verschieben, Vergrößern, Kopieren und Löschen wie bei jeder Zeichnung. Im PDF wird sie mitgedruckt.

### Tagebuch / Laborbuch

- **Tagebuch anlegen:** Seitenleiste → Bereich **Diaries** → **+**. Jedes Tagebuch ist eine Datei im Ordner `Diaries/` des Projektordners.
- **Synchronisierter Ordner:** Die Tagebuch-Datei hält Gestaltung, Sticker und abgeschlossene Seiten (die Einträge selbst sind Notes in den Maps). Wurde sie auf einem anderen Gerät geändert, während das Tagebuch hier offen war, führt MindMapper beim Speichern beides zusammen – pro Seite: was du hier geändert hast, kommt zu dem, was das andere Gerät gespeichert hat („… auch auf einem anderen Gerät geändert – beides bleibt erhalten“). Hat das Sync-Programm trotzdem eine **Konfliktkopie** angelegt (`Arbeit.diary [conflicted].json`), steht am Tagebuch in der Seitenleiste **⚠ n**: Kopie mit Uhrzeit und „gleicher Inhalt“, **Diese Version behalten…** (ersetzt die Tagebuch-Datei), **Kopie löschen…**, **Alle n Kopien löschen…**.
- **Tagebuch löschen** geht bewusst nicht in der App (Schutz, z. B. fürs Laborbuch). Wer eines loswerden will, löscht im Explorer die Datei `Diaries/<Name>.diary.json` im Projektordner und klickt danach in der Seitenleiste auf **⟳** (Ordner neu einlesen). Damit verschwinden Gestaltung, Sticker und abgeschlossene Seiten. Die Einträge selbst sind Notizen in den Maps und bleiben dort, bis du sie löschst. Legst du später ein Tagebuch mit demselben Namen an, erscheinen sie wieder darin.
- **Eintrag schreiben:** Rechtsklick → **Diary entry** (oder **Insert → Diary entry**). Im Panel Tagebuch, Tag und Uhrzeit wählen – neue Einträge landen im zuletzt benutzten Tagebuch, mit heutigem Datum und aktueller Uhrzeit.
- **Notes ins Tagebuch übernehmen** (z. B. Ergebnisse fürs Laborbuch, ohne abzutippen): Note(s), To-do-Liste, Task, Bild oder Gruppe markieren → Rechtsklick → **Ins Tagebuch übernehmen**. Daneben entsteht ein neuer Tagebuch-Eintrag von heute (Tag, Uhrzeit und Tagebuch im Panel änderbar). Er ist eine **Kopie**: Ändert sich die Note später, bleibt der Eintrag, wie er war.
  - **Als Text (bearbeitbar):** Notes als Text, To-do-Listen und Outlines mit ihren Kästchen (abgehakt bleibt abgehakt), Tasks mit Status, Fortschritt und Frist, Überschriften, Code, Links, Bilder mit Beschriftung. Eine **Gruppe** bringt alles mit, was in ihr liegt: ihr Titel als Überschrift, darunter ihr Inhalt in Lesereihenfolge (von oben nach unten, links nach rechts), innere Gruppen eine Stufe tiefer. Bilder, auf die du geschrieben oder gezeichnet hast, kommen so, wie sie auf der Map aussehen. Pfeile und Zeichnungen gehen in der Textfassung verloren.
  - **Als Bild (PNG, wie auf der Map):** ein Bild der Notes genau so, wie sie auf der Map stehen – mit Pfeilen, Farben, Anordnung und Zeichnungen. Gut für Gruppen und Skizzen.
  - Gibt es mehrere Tagebücher, steht jede Variante für jedes Tagebuch im Menü (das zuletzt benutzte zuerst). Gibt es noch keines, fragt MindMapper zuerst nach dem Namen eines neuen.
- **Inhalt** ist Markdown: Überschriften, fett, kursiv, Listen, Kästchen, Zitate, Code, Links und Tabellen – alle Zeichen im Abschnitt **Markdown-Zeichen** unten. **Bilder** beim Schreiben mit `Ctrl+V` einfügen oder hineinziehen – sie werden in der Map gespeichert. Doppelklick bearbeitet den Text, `Ctrl+Enter` oder `Esc` beendet.
- **Kopfzeile:** Zeigt ein Pfeil von einer anderen Note **auf** den Eintrag, erscheint diese Note im Tagebuch über dem Eintrag (Titel, Status, Fortschritt, Deadline, Tags), mehrere nebeneinander. Hängt sie über weitere Pfeile an einer Task, wird die oberste Task als **⤴ Haupttask** genannt. Liegt eine Note ohne eigenen Pfeil lose in einer Gruppe, geht die Suche über die Gruppe weiter (z. B. Subaufgabe → Gruppe → Note → Eintrag). Eine Task, die nur *in* derselben Gruppe liegt, ohne Pfeil auf die Gruppe, zählt nicht.
- **Lesen:** Klick auf das Tagebuch in der Seitenleiste, oder **↗** / `Ctrl+Klick` am Eintrag (öffnet direkt dessen Seite). Eine Seite pro Tag, leere Tage fehlen. **←/→** blättern, Mausrad scrollt, die Auswahl oben springt zu einem Tag. **↗ Map** am Eintrag zeigt ihn in seiner Map.
- **📅 Kalender** in der Leseansicht: Tage mit Einträgen sind anklickbar, abgeschlossene tragen 🔒.
- **🎨 Gestaltung** pro Tagebuch: Schrift (Liste oder beliebiger installierter Name), Größe, Text-, Akzent- und Papierfarbe, Linierung (keine, Linien, Karos, Punkte). Wird sofort angezeigt und im Tagebuch gespeichert – die Maps bleiben unverändert.
- **🔒 Seite abschließen** (z. B. fürs Laborbuch): Einträge, Kopfzeilen und Bilder des Tages werden ins Tagebuch kopiert, die Seite zeigt ab dann diesen Stand.
  - Wird eine Notiz danach geändert, gelöscht oder auf einen anderen Tag gelegt, steht das als ✎-Hinweis über dem Eintrag. Später hinzugekommene Einträge erscheinen unter **Nach dem Abschluss hinzugekommen**.
  - Auf der Map trägt die Notiz 🔒 im Kopf, nach einer Änderung zusätzlich **✎ geändert**.
  - **Wieder öffnen** (mit Rückfrage) verwirft die abgeschlossene Fassung.
- **🖼 Sticker** (Leseansicht oben rechts) schaltet die Seite in den Gestaltungsmodus: **😀 Sticker** (Emoji), **🖼 Bild** und Zeichnungen (▭ ◯ ╱ ➚, Farbe daneben) frei auf die Seite setzen. Ziehen verschiebt, die Ecke ändert die Größe, der runde Griff darüber dreht (mit `Shift` in 15°-Schritten), `Entf` oder 🗑 löscht. Am Handy: zwei Finger auf dem gewählten Sticker / Bild drehen und skalieren ihn. **✓ Fertig** beendet den Modus. Sticker & Co. gehören zur Tagebuchseite (nicht zur Notiz in der Map), bleiben auch auf abgeschlossenen Seiten und werden mitgedruckt.
  - **Wie eingeklebt:** Ein Sticker gehört zu dem Eintrag, auf dem er abgelegt wird (zwischen zwei Einträgen: zum oberen, über dem ersten: zur Seite). Rutscht der Eintrag später nach unten, z. B. weil darüber ein neuer Eintrag dazukommt, wandert der Sticker mit.
  - **Platz schaffen:** Im Gestaltungsmodus den **Kopf eines Eintrags** nach unten ziehen – darüber entstehen Leerzeilen (in ganzen Zeilen, zurück bis zum ursprünglichen Platz), z. B. für ein Bild zwischen zwei Einträgen.
  - **Am Handy:** Die Seite behält ihre A4-Breite (gleicher Umbruch wie im Druck, Sticker bleiben an ihrem Platz) und wird als Ganzes auf Bildschirmbreite verkleinert – wie ein PDF. Mit einem Finger scrollen, mit **zwei Fingern** hineinzoomen (bis doppelte Größe).
  - **Auf der Linie:** Jeder Eintrag beginnt auf einer Linie der Linierung, Absätze und Überschriften haben Abstände in ganzen Zeilen. Ragt ein Sticker unter den Text seines Eintrags, beginnt der nächste Eintrag erst darunter (in ganzen Zeilen). Die Seite ist mindestens so lang wie ihr tiefster Sticker, nichts wird abgeschnitten.
- **🖨 Drucken / PDF:** diese Seite, das ganze Tagebuch oder ein Zeitraum. Für ein PDF im Druckdialog „Als PDF speichern“ wählen. Jede Tagebuchseite beginnt auf einem neuen Blatt. **Seitenhintergrund** im Druckdialog: *Wie am Bildschirm* (Papierfarbe und Linierung), *Weiß* (Linierung auf reinem Weiß) oder *Leer* (reinweiß, ohne Linierung). Die Papierfarben sind ganz leicht getönt (auch „Weiß“ am Bildschirm ist ein warmes Off-White) – mit *Wie am Bildschirm* druckt der Drucker diesen Ton mit, mit *Weiß* oder *Leer* bleibt das Papier wirklich weiß. Die Wahl merkt sich der Browser.
- Tagebucheinträge erscheinen nicht in Overview und Auslastung und werden beim Carry-over nicht übertragen.

### Blöcke: Notizblock mit A4-Seiten

Ein **Block** ist ein Notizblock für ein Thema, z. B. ein Training oder einen Kurs: feste **A4-Seiten**, auf die du mit dem Stift schreibst, tippst, zeichnest oder Fotos legst – wie in einen Papierblock. Anders als das Tagebuch hat ein Block keine Tage: Du schreibst einfach Seite für Seite weiter.

- **Block anlegen:** Seitenleiste → Bereich **Blöcke** → **+**. Thema, Unterordner (optional, zum Gruppieren), A4 hoch oder quer und Linierung (keine, Linien, Karos, Punkte, **Notenlinien**) wählen. Notenlinien: Fünferlinien mit 2 mm Linienabstand, alle 20 mm ein System (A4 hoch 14, quer 10), mit Rand links und rechts. Jeder Block ist eine Map im Ordner `Blocks/` des Projektordners. Umbenennen, verschieben und löschen wie bei jeder Map (Rechtsklick in der Seitenleiste).
- **Alles von der Map geht:** Stift, Textmarker, Radierer, Linien, Formen, Text, Notizen, To-dos, Tasks, Bilder. Aufgaben mit Frist aus einem Block erscheinen in Overview und Auslastung – mit Seite, z. B. „📓 FIB-Training · S. 3“.
- **Leiste am Rand:** senkrecht an der Seite der freien Hand (Rechtshänder: links, Linkshänder: rechts – Panel → *Darstellung* → **Schreibhand**), damit die schreibende Hand am unteren Seitenrand nicht darauf liegt. Ist das Panel eingeklappt, rückt sie etwas nach innen, sodass der Knopf zum Ausklappen frei bleibt. Am Handy liegt sie quer am unteren Rand. Die **Statusleiste** ist in einem Block ausgeblendet – die aufgelegte Hand kann sie nicht versehentlich antippen und die Übersicht öffnen; kurze Hinweise erscheinen stattdessen oben über der Seite.
  - **▲ 2 / 5 ▼** blättert (am Handy **◀ Seite 2 / 5 ▶**); ein Klick auf die Seitenzahl zeigt alle Seiten mit Datum zum Springen. Auch `Bild ↑` / `Bild ↓`, `←` / `→` (wenn nichts markiert ist), `Pos1` / `Ende`. Das **Mausrad scrollt** durch die Seiten, `Ctrl` + Mausrad zoomt. **Fit** passt die aktuelle Seite wieder ein.
  - **＋** hängt eine neue Seite an. **⋯**: Seite davor / danach einfügen, nach vorne / hinten verschieben, löschen (mit Rückfrage, wenn etwas darauf steht), **Bilder dieses Blocks…**, **Drucken / PDF…**, **Link auf diese Seite kopieren**. Alles davon lässt sich mit `Ctrl+Z` zurücknehmen.
  - **✍️** Stift an / aus, **T** Text: dann dorthin tippen, wo er stehen soll (danach ist das Text-Werkzeug wieder aus), **☐** To-do-Liste.
  - **📷** nimmt ein Foto auf (Handy / Tablet: direkt die Kamera) und legt es in Seitenbreite auf die Seite, **🖼️** fügt Bilder vom Gerät ein. Danach ist der Stift an – zum Draufschreiben. Was du auf ein Bild zeichnest, hängt am Bild und wandert mit.
  - **🎨** Linierung, Papierfarbe, hoch / quer (der Inhalt wandert mit seiner Seite mit) und die Seitenansicht: **Breite einpassen** oder **ganze Seite**.
- **Auf Tablet und Handy** ist der Stift beim Öffnen eines Blocks gleich an. Am PC bleibt er aus, damit die Maus nicht versehentlich zeichnet (`P` schaltet ihn ein).
- **Fotos im Block** werden als eigene Dateien in `Blocks/_images/` gespeichert (auf 1600 Pixel verkleinert), nicht in der Map-Datei. So bleibt der Block klein und das automatische Speichern schnell – auch mit Dropbox am Tablet. Kopierst oder verschiebst du ein Bild aus dem Block in eine normale Map, wird es dort wie gewohnt eingebettet.
  - **⋯ → Bilder dieses Blocks…** zeigt alle Fotos mit der Seite, auf der sie liegen (Klick springt hin), **⤓** speichert das Original. Gelöschte Bildnotizen lassen ihre Datei zurück (für `Ctrl+Z`); sie stehen dort als **unbenutzt** und lassen sich mit **Gewählte unbenutzte Bilder löschen…** aufräumen.
  - Beim Löschen eines Blocks fragt MindMapper, ob seine Bilder mit gelöscht werden sollen.
  - **Original speichern…** (Rechtsklick auf ein Bild oder im Panel) gibt es bei jedem Bild, auch in normalen Maps.
- **Drucken / PDF** (`Ctrl+P`): diese Seite, alle Seiten oder Seiten von–bis – jede Seite auf einem eigenen A4-Blatt in Originalgröße, mit Linierung und Kopfzeile. **Seitenhintergrund** im Druckdialog: *Wie am Bildschirm* (Papierfarbe und Linierung), *Weiß* (Linierung auf reinem Weiß) oder *Leer* (reinweiß, ohne Linierung). Die Papierfarben sind ganz leicht getönt (auch „Weiß“ am Bildschirm ist ein warmes Off-White) – mit *Wie am Bildschirm* druckt der Drucker diesen Ton mit, mit *Weiß* oder *Leer* bleibt das Papier wirklich weiß. Die Wahl merkt sich der Browser. **Als PNG kopieren** legt die aktuelle Seite als Bild in die Zwischenablage.
- **Seitenlinks:** **⋯ → Link auf diese Seite kopieren** legt `[FIB-Training · S. 3](Blocks/FIB-Training.mindmap.json#3)` in die Zwischenablage. In einen **Tagebuch-Eintrag** oder eine Markdown-Note eingefügt, wird daraus ein Link, der den Block auf Seite 3 öffnet. Ins **Link-Feld** einer Note (Panel) eingefügt, öffnet ↗ die Seite. Wird der Block umbenannt, ziehen die Links mit.
- **Flüssig auch bei vielen Seiten:** Gezeichnet werden nur die Seiten in der Nähe des Bildschirms.

### Markdown-Zeichen (Markdown-Note und Tagebuch-Eintrag)

Eine **Markdown-Note** und ein **Tagebuch-Eintrag** sind reiner Text mit ein paar Zeichen für die Formatierung (*Markdown*). Beim Bearbeiten (Doppelklick) siehst du den Text mit diesen Zeichen in Schreibmaschinenschrift; `Ctrl+Enter` oder `Esc` beendet, danach steht die fertige Formatierung da. Die Markdown-Note ist gut für eine schnelle Tabelle oder Liste auf der Map, die nicht ins Tagebuch soll – einfügen per Rechtsklick → **Markdown**. Markdown wirkt **nur in diesen beiden Typen** – normale Notes und Outline-Notes zeigen ihren Text so, wie er getippt ist (eine Outline gliederst du mit `Enter` und `Tab`).

| Du schreibst | Ergebnis |
|---|---|
| `# Titel`, `## Titel` … `###### Titel` | Überschrift, Ebene 1 bis 6 (Raute, Leerzeichen, Text) |
| Zeile, `Enter`, nächste Zeile | der Zeilenumbruch bleibt |
| eine leere Zeile dazwischen | neuer Absatz |
| `**fett**` oder `__fett__` | **fett** |
| `*kursiv*` oder `_kursiv_` | *kursiv* |
| `~~weg~~` | durchgestrichen |
| Text zwischen zwei Backticks, z. B. `npm start` | Code in Schreibmaschinenschrift |
| drei Backticks allein in einer Zeile, darunter Code, dann wieder drei Backticks | Codeblock; Leerzeichen und Zeilen bleiben, wie sie sind |
| `> Gedanke` | Zitat, eingerückt mit Balken |
| `---` allein in einer Zeile | Trennlinie |
| `- Punkt` (auch `*` oder `+`) | Aufzählung |
| `1. Punkt` | nummerierte Liste |
| zwei Leerzeichen vor `- Punkt` | Unterpunkt; `Tab` fügt beim Schreiben genau diese zwei Leerzeichen ein |
| `- [ ] offen` · `- [x] erledigt` | Kästchen, leer bzw. abgehakt (nur Anzeige – abgehakt wird im Text mit `x`) |
| `[Text](https://beispiel.de)` | Link, öffnet in einem neuen Tab (auch `mailto:`) |
| `[Text](Blocks/FIB.mindmap.json#3)` | Link auf eine Map des Projekts; mit `#3` auf Seite 3 eines Blocks |
| Bild mit `Ctrl+V` einfügen oder hineinziehen | Bild, gespeichert in der Map; im Text steht dafür `![Bild](asset:…)` |

**Tabellen** schreibst du Zeile für Zeile, die Spalten getrennt durch `|`:

- Kopfzeile: `| Probe | Wert |`
- darunter die Trennzeile: `|---|---:|` – sie macht aus den Zeilen eine Tabelle. Der Doppelpunkt richtet die Spalte aus: `:---` links, `:---:` mittig, `---:` rechts (gut für Zahlen).
- dann die Zeilen: `| A | 1,2 |`, `| B | 3,4 |` – die Tabelle endet an der ersten Zeile ohne `|` oder einer leeren Zeile.

**Gut zu wissen:**
- Die Zeichen wirken nur am richtigen Platz: `#` und `-` am Zeilenanfang mit Leerzeichen danach, `**` direkt am Wort (`**so**`, nicht `** so **`).
- Bilder aus dem Netz (`![…](https://…)`) lädt MindMapper nicht – füge sie lieber ein, dann liegen sie in der Map und sind auch offline und im Druck da.
- HTML im Text wird nicht ausgeführt, sondern als Text gezeigt. Ein Eintrag kann also nie etwas anderes tun, als Text anzuzeigen.

## 17. Emoji

`Ctrl+.` oder `Ctrl+Shift+E` (auch beim Schreiben), Rechtsklick → **Emoji…** (an der Stelle des Klicks) oder **Insert → Emoji…**: ins Textfeld einfügen oder als eigene, große Note. Am Handy kommen Emojis in einen Text einfach über die Handy-Tastatur. Eine solche **Emoji-Note** verhält sich wie ein Bild: Das Zeichen wächst mit dem Rahmen, und sie lässt sich drehen (runder Griff, Rechtsklick → **Rotate**, am Handy zwei Finger). Steht der Cursor in einem **Eingabefeld des Panels** (z. B. Tags, Link, Name einer Routine-Kategorie), landet das Emoji in diesem Feld.

## 18. Darstellung: Darkmode, Sprache, Panel

- **Farbschema**: Knopf 🌓 / 🌙 / ☀️ oben rechts wechselt Auto → Dunkel → Hell. *Auto* folgt der Windows-Einstellung. Auch im Panel (leere Fläche anklicken) unter **Darstellung**. Notizfarben, die du selbst gesetzt hast, bleiben unverändert.
- **Sprache**: Knopf **EN / DE** oben rechts oder Panel → Darstellung → Sprache. Standard ist Englisch. Inhalte von Vorlagen (z. B. „Morning“, „Goals“ in Tages-/Wochenplänen) bleiben englisch, damit Übertrag und Routinen weiter funktionieren.
- **Panel ausblenden**: Toolbar **Panel** oder ✕ oben im Panel. Zurückholen mit der Lasche **‹** am rechten Rand.
- **Panel-Breite**: den schmalen Streifen links vom Panel ziehen. Doppelklick = Standardbreite, Pfeiltasten ←/→ ändern die Breite in 15-px-Schritten (Streifen vorher anklicken).
- Alle drei Einstellungen werden im Browser gespeichert.

## 19. Gut zu wissen

- Alles bleibt lokal: Maps sind lesbare JSON-Dateien in deinem Ordner.
- Undo/Redo gilt für die offene Map. Was in **andere** Maps geschrieben wurde (Move to map, Carry-over), nimmst du mit **Undo move** bzw. von Hand zurück. Ausnahme: Abgehakte 🔁/📌-Einträge und Termine werden beim Undo auch in den anderen Plänen zurückgenommen.
- Ist dieselbe Map in zwei Tabs oder auf zwei Rechnern gleichzeitig offen, wird nichts still überschrieben: Hat sich die Datei inzwischen woanders geändert, fragt MindMapper beim Speichern, welche Version bleiben soll (*Andere Version behalten*, *Beide behalten*, *Meine Version behalten*). Schreibzugriffe auf andere Maps und das Tagebuch brechen in diesem Fall mit einem Hinweis ab. Details in Kapitel 1 unter **Schutz vor Überschreiben** und **Synchronisierter Ordner**.
