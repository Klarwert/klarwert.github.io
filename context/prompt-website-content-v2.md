# Thesarium-Website – Content & Struktur v2 (verifizierte Bugs + Positionierung)

Baut auf der bereits umgesetzten visuellen Basis (`prompt-website-redesign.md`) auf. Dieser Prompt ändert **Inhalt und Struktur**, nicht das Design-System (Farben/Typografie/Glass-Cards bleiben wie spezifiziert). Alle Texte unten sind final, nicht umformulieren.

## Teil A – Drei verifizierte Bugs (zuerst, vor jedem Content-Update)

- [ ] 1. **GitHub-Stats sind auf `/download` korrekt (echte Werte), auf Start und `/windows` (vermutlich auch `/macos`, `/linux`) weiterhin `—`.** Prüfen, ob es zwei unterschiedliche Footer-Implementierungen gibt, oder ob nur eine Seite die Fetch-Funktion tatsächlich aufruft und die anderen eine statische Fallback-Version rendern. Eine einzige, wirklich geteilte Footer-Komponente auf allen Seiten.
- [ ] 2. **Alle Repo-Links zeigen auf `AnselmJo/Thesarium`** (GitHub-Icon, "Quellcode ansehen", Issues, Discussions, Release-Link) statt `Thesarium/Thesarium`. Zentrale Repo-Referenz (`src/lib/repo.ts` laut README) korrigieren, nicht einzelne Links.
- [ ] 3. **`/download` und die drei OS-Einzelseiten (`/windows`, `/macos`, `/linux`) enthalten denselben Inhalt doppelt.** Entscheidung: `/download` wird die einzige vollständige Seite (alle drei OS hintereinander, wie aktuell schon dort vorhanden). Die drei Einzelseiten werden zu schlanken Weiterleitungen auf `/download#windows` / `/download#macos` / `/download#linux` (Anker auf die jeweilige Sektion der kombinierten Seite) – Inhalt existiert dann nur noch an einer Stelle. Alle bestehenden Links auf `/windows` etc. (Hero, andere Seiten) entsprechend auf die Anker anpassen.

## Teil B – Startseite: Subhead, neue Sektion, Feature-Gruppierung

- [ ] 4. **Subhead ersetzen** (Headline bleibt unverändert):

  ```
  Mehrere Konten, ein Depot, eine Excel-Tabelle, die nie aktuell ist –
  und trotzdem kein wirklicher Überblick. Thesarium bringt deine Finanzen
  zusammen, ohne dass du sie einem Unternehmen anvertraust.
  ```

- [ ] 5. **Neue Sektion "Deine Daten bleiben bei dir"**, direkt nach der Trust-Leiste. Ersetzt die ersten zwei Punkte der bestehenden Trust-Leiste (nicht zusätzlich, sonst Redundanz – Trust-Leiste behält nur noch "Open Source" und wird um den Satz aus Punkt 9 unten ergänzt):

  ```
  Deine Finanzdaten gehören dir.

  Thesarium hat keinen Server, keine Cloud, kein Login.
  Deine Bankumsätze werden auf deinem Gerät verarbeitet – und bleiben dort.
  ```

  Darunter ein einfacher, reiner CSS/HTML-Ablauf (keine Grafik-Datei, kein JS – vier Textboxen mit Pfeilen dazwischen, `.glass-card`-Stil):

  ```
  Online-Banking  →  CSV/Excel  →  Thesarium  →  deine lokale Datenbank
  ```

  Darunter klein, `--slate`: `✕ keine Cloud · ✕ kein Login · ✕ kein Tracking`

- [ ] 6. **Feature-Karten neu gruppieren** (bestehende Karten-Texte bleiben, nur die Struktur ändert sich – aus 6 gleichrangigen Karten werden 3 Gruppen + 1 Szenario-Absatz):

  ```
  Verstehen — Wo geht dein Geld hin?
    → Import & Kategorisierung, Verträge & Wiederkehrendes

  Planen — Was willst du mit deinem Geld?
    → Sparen nach Zweck, Budgets

  Vorausdenken — Was bedeutet das für deine Zukunft?
    → Finanz-Rechner (FIRE, Zinseszins, Entnahmeplan)
  ```

  Danach eigener, kleinerer Absatz statt einer vierten Gruppe:

  ```
  Wenn im März die Steuererklärung ansteht

  Thesarium hat deine relevanten Buchungen bereits kategorisiert und
  zugeordnet. Ausgaben → Kategorien → steuerrelevante Positionen →
  Unterlagen für den Steuerberater. Vorsichtig formuliert: Thesarium
  bereitet vor, es ersetzt keine Steuerberatung.
  ```

- [ ] 7. **Annotierter Screenshot statt reinem Bild**, im "So sieht Thesarium aus"-Bereich: vier native `<details>`/`<summary>`-Elemente absolut über dem bestehenden `thesarium-dashboard-dummy.svg` positioniert (kleiner runder Marker mit Zahl als `<summary>`, Tooltip-Text als aufklappbarer Inhalt) – **kein JavaScript**, nativ tastaturbedienbar und screenreader-zugänglich per Default:

  ```
  ① Geldfluss — „Wo ist dein Geld diesen Monat hingeflossen?“
  ② Kategorien — „Lebensmittel, Wohnen, Mobilität – automatisch erkannt.“
  ③ Budgets — „Nicht erst am Monatsende merken, dass du drüber bist.“
  ④ Kontostand — „Konten und Depot gemeinsam im Blick.“
  ```

- [ ] 8. **Open-Source-Absatz stärken**, ersetzt die bisherige knappe Trust-Bullet "Open Source – der komplette Code ist einsehbar":

  ```
  Du musst uns nicht vertrauen.

  Thesarium ist Open Source. Du kannst selbst überprüfen, welche Daten
  gespeichert werden, wie der Import funktioniert und ob irgendetwas
  an einen Server gesendet wird.

  [Quellcode auf GitHub ansehen]
  ```

- [ ] 9. **"Für wen"-Sektion**, neu, vor der FAQ:

  ```
  Thesarium ist für dich, wenn du …
  – mehrere Konten oder ein Depot hast und den Überblick verlierst
  – bisher Excel oder mehrere Apps für deine Finanzen nutzt
  – deine Bankzugangsdaten keiner weiteren App geben willst
  – lieber selbst entscheidest, statt dir Empfehlungen geben zu lassen

  Thesarium ist nicht für dich, wenn du …
  – deine Konten automatisch synchronisiert haben willst
  – eine fertige Anlageberatung erwartest
  ```

- [ ] 10. **"Kostenlos" reduzieren:** bleibt nur in der Hero-Vertrauenszeile ("Kostenlos für immer. Kein Konto, keine Cloud, kein Abo."). Die Trust-Leiste-Bullet "Kostenlos – für immer, keine Abos, keine Werbung" wird ersetzt durch:

  ```
  Deine Daten bleiben lokal. Dein Code bleibt offen. Deine
  Entscheidungen bleiben deine.
  ```

## Teil C – FAQ überarbeiten

Ersetzt die bestehenden 6 Fragen durch diese 7 (Reihenfolge wie unten):

```
Ist Thesarium wirklich kostenlos?
Ja, vollständig und für immer. Kein Abo, keine Pro-Version,
keine versteckten Kosten. Thesarium ist Open Source und bleibt es.

Warum verbindet sich Thesarium nicht direkt mit meiner Bank?
Bewusste Entscheidung: der Export dauert bei den meisten Banken nur
wenige Klicks. Dafür gibst du niemals deine Bankzugangsdaten weiter,
und deine Daten landen auf keinem fremden Server.

Muss ich meine Umsätze jedes Mal komplett neu importieren?
Nein – Thesarium erkennt bereits importierte Buchungen automatisch
und überspringt sie. Du kannst dieselbe Exportdatei jederzeit
erneut importieren, ohne Duplikate zu erzeugen.

Was passiert mit meinen Daten, wenn ich Thesarium lösche?
Nichts weiter – deine Daten liegen in einer einzelnen Datei auf
deinem Gerät. Löschst du die App, bleibt diese Datei, bis du sie
selbst löschst oder vorher exportierst.

Was passiert, wenn Thesarium irgendwann nicht mehr weiterentwickelt wird?
Thesarium bleibt funktionsfähig, weil alles lokal auf deinem Gerät
läuft, unabhängig von uns. Und weil der Code offen ist, kann jeder –
auch du – die Entwicklung fortführen.

Für welche Betriebssysteme gibt es Thesarium?
Windows, macOS und Linux.

Unterstützt Thesarium andere Sprachen als Deutsch?
Aktuell ist Thesarium bewusst auf den deutschen Finanz- und
Steuerkontext ausgelegt. Weitere Sprachen sind vorbereitet,
aber noch nicht aktiv.
```

## Teil D – Neue Seite: Datenschutz

- [ ] 11. Neue Route `/datenschutz`, im Nav-Footer verlinkt (nicht im Haupt-Nav, um diesen nicht zu überladen). Inhalt:

  ```
  Deine Daten. Dein Rechner.

  |                          | Thesarium |
  |--------------------------|----------|
  | Cloud                    | ❌       |
  | Benutzerkonto            | ❌       |
  | Bankzugang               | ❌       |
  | Server für Finanzdaten   | ❌       |
  | Tracking                 | ❌       |
  | Lokale Datenbank         | ✅       |
  | Open Source              | ✅       |

  Was Thesarium lokal speichert
  [kurz: Kontobewegungen, Kategorien, Verträge, Einstellungen –
  alles in einer lokalen SQLite-Datei]

  Was Thesarium niemals überträgt
  [Bankzugangsdaten, Kontostände, Transaktionsdetails]

  Welche Netzwerkverbindungen die App überhaupt nutzt
  [ehrlich benennen: z. B. der optionale Community-Regel-Update-Check
  gegen GitHub – das ist die einzige Netzwerkverbindung, die die App
  von sich aus aufbaut, und lädt ausschließlich Kategorisierungsregeln,
  nie eigene Daten hoch]
  ```

  Letzter Absatz muss zur tatsächlichen Implementierung passen – bei Unsicherheit im Code nachsehen, welche Netzwerkaufrufe die App wirklich macht, nicht raten.

## Nicht Teil dieses Auftrags

Volle Informationsarchitektur mit separaten Funktionen-/Import-/Open-Source-Seiten – bewusst zurückgestellt, zu viel Pflegeaufwand für ein Ein-Personen-Projekt. Banken-Kompatibilitätstabelle – zurückgestellt, bis das Community-Bankformat-Templates-Repo genug Einträge hat, um sie automatisch zur Build-Zeit zu erzeugen statt händisch zu pflegen.

## Definition of Done

- [ ] Alle drei Bugs aus Teil A manuell auf allen Seiten geprüft (nicht nur Startseite).
- [ ] `/windows`, `/macos`, `/linux` leiten zur jeweiligen Anker-Sektion auf `/download` weiter, Inhalt existiert nur noch einmal.
- [ ] Neue Sektionen zeigen keine inhaltliche Überlappung mit der (gekürzten) Trust-Leiste.
- [ ] `/datenschutz` ist über den Footer erreichbar und der letzte Absatz stimmt mit den tatsächlichen Netzwerkaufrufen der App überein.
