# Thesarium-Website – Redesign v6 (Rotations-Beispiel jetzt vollständig CSS-only, OS-Umschalter, Repo-Org korrigiert)

Dieser Prompt ist bewusst vollständig ausformuliert – Copy-Texte, Farben, Struktur, Assets sind fertig. Nicht umformulieren, nicht neu gestalten, nicht nach Alternativen suchen. Bei echten technischen Zwängen (siehe "Wenn etwas nicht geht" unten) im Rahmen der genannten Leitplanken selbst entscheiden, nicht nachfragen.

## Was beim letzten Versuch schiefging – nicht wiederholen

Ein vorheriger Durchlauf (schwächeres Modell) hat nur den Text-/Navigations-Layer umgesetzt und praktisch den gesamten visuellen Auftrag ausgelassen: keine Glass Cards, kein Notebook-Mockup, keine Floating-/Scroll-Animationen, kein Datenfluss-Motiv, keine GitHub-Stats, Logo weiterhin kaputt, Astro-Standard-Favicon/Titel nie ersetzt. Ein zweiter Durchlauf hat mehr umgesetzt, aber weitere konkrete Bugs hinterlassen (siehe unten) und einige Elemente (Datenfluss-Animation, dynamisches Beispiel) nicht sichtbar fertiggestellt.

**Leitprinzip für diesen dritten Durchlauf: Einfachheit, Verständlichkeit und Performance stehen über visueller Vollständigkeit.** Wo ein Feature ein reales Cross-Browser- oder Fragilitäts-Risiko trägt (siehe Datenfluss-Motiv unten – jetzt gestrichen), lieber weglassen als wackelig umsetzen. Bevorzuge Tailwind-Utility-Klassen gegenüber handgeschriebenem custom CSS, wo beides dasselbe leistet – Utilities stehen im Markup selbst und werden seltener vergessen als eine separate, einzubindende CSS-Datei.

## Repo & Ausgangslage (korrigiert)

- **Website-Repo:** `https://github.com/Thesarium/Thesarium.github.io` – eigene GitHub-Organisation "Thesarium" (nicht der persönliche AnselmJo-Account). Repo-Name-Konvention `<owner>.github.io` bedeutet Root-Domain-Deploy: `astro.config.mjs` braucht `site: 'https://Thesarium.github.io'` **ohne** `base`-Pfad.
- **App-Repo (Referenz für Screenshots/Feature-Fakten):** `https://github.com/Thesarium/Thesarium`.
- **Zuerst lesen:** `AGENTS.md` und `CLAUDE.md` im Website-Repo – falls dort Konventionen zu Ordnerstruktur/Namensgebung stehen, haben die Vorrang vor Annahmen in diesem Dokument.
- **Bestehende Struktur laut Repo-README, nicht neu erfinden:** Astro + **Tailwind CSS** (bereits im Einsatz, bleibt), vier Seiten (`Startseite` + `Windows`/`macOS`/`Linux`-Unterseiten), eine vorhandene Download-Button-Komponente mit clientseitiger OS-Erkennung in `src/components/`, zentrale Repo-Referenzen in `src/lib/repo.ts`. Dieses Redesign betrifft die **Startseite** (Hero, Trust-Leiste, Features, So-funktioniert's, Screenshots, FAQ, Footer) – die drei OS-Unterseiten bleiben inhaltlich unverändert, bekommen nur denselben Header/Footer wie die Startseite.
- **Download, drei gleichrangige Buttons (korrigiert – nicht mehr "ein erkanntes System + Nebenlink"):** die Primär-CTA-Reihe im Hero (siehe Hero-Sektion unten) trägt `id="download"` und zeigt direkt drei optisch identische Buttons: "Windows" / "macOS" / "Linux", jeweils mit passendem Lucide-Icon, gleiche Größe, gleiches Gewicht. Kein OS-Erkennungs-Vorrang mehr. Der Sticky-Header-Button "Herunterladen" ist ein Anchor-Link `href="#download"` (`scroll-behavior: smooth`), der zu dieser Reihe scrollt – **vorher prüfen, dass die ID tatsächlich existiert und keine andere Sektion diese ID nochmal verwendet**, das war der Grund für den "landet an einem komischen Ort"-Bug.
- **Nebenbei, niedrige Priorität:** `Thesarium/Thesarium.github.io` hat GPL-3.0 als Lizenz, das App-Repo MIT – für Konsistenz auf MIT ändern, aber nicht falls das den Hauptauftrag verzögert.

**Sofort-Fixes, vor allem anderen, mit Beweis abschließen (siehe Definition of Done):**
1. Logo-Bildlink reparieren (war zuletzt weiterhin kaputt).
2. Browser-Tab-Titel und Favicon ersetzen – aktuell noch Astro-Standard-Icon/Titel, das allein zeigt, dass die Projekt-Konfiguration nie angefasst wurde.

## Definition of Done – jeden Punkt einzeln mit Beleg bestätigen

Nach Abschluss für **jeden** der folgenden Punkte explizit angeben, wo im Code er umgesetzt ist (Datei + kurzer Auszug), nicht nur "erledigt" behaupten. Ein Ergebnis, das nur Fließtext und eine Navigationsleiste zeigt, aber keinen der folgenden Punkte, gilt als **nicht umgesetzt** – unabhängig davon, ob `npm run build` fehlerfrei durchläuft:

- [ ] Logo lädt sichtbar (kein gebrochenes Bild-Icon)
- [ ] Browser-Tab zeigt Thesarium-Favicon + korrekten Titel, nicht Astro-Standard
- [ ] Hero: SVG-Notebook-Mockup mit `thesarium-dashboard-dummy.svg` sichtbar
- [ ] Hero: mindestens 2 der 3 `.glass-card`-Elemente sichtbar mit erkennbarem Blur-Effekt (visuell prüfen, `backdrop-filter` kann in manchen Dev-Umgebungen ohne GPU-Beschleunigung schwach wirken – Code-Vorhandensein zählt)
- [ ] Floating-Animation der Glass Cards läuft (im Browser beobachten, nicht nur Code lesen)
- [ ] Drei gleichrangige Download-Buttons (Windows/macOS/Linux) sichtbar, Header-Link "Herunterladen" scrollt tatsächlich zu ihnen, Ziel ist **nicht** vom Sticky-Header verdeckt (`scroll-margin-top` gesetzt und im Browser geprüft)
- [ ] Windows-/macOS-/Linux-Seite: Inhalt zentriert, keine überlappenden Elemente, gleicher Layout-Container wie die Startseite
- [ ] Code-/Terminal-Block auf der macOS-Seite hat einen funktionierenden Kopieren-Button
- [ ] Rotierendes Beispiel: reine CSS-Keyframe-Lösung (kein JS), Empfänger+Betrag+Pfeil+Badge stehen in einer Zeile, über einen vollen 12-Sekunden-Zyklus im Browser beobachtet ist **immer genau ein** Beispiel sichtbar (nie zwei gleichzeitig, nie keines) – negative `animation-delay`-Werte sind erfahrungsgemäß fehleranfällig, deshalb explizit einen vollen Zyklus lang beobachten, nicht nur kurz reinschauen
- [ ] Footer-Jahr korrekt (dynamisch, nicht hardcodiert)
- [ ] Lizenz konsistent: Repo-Lizenz und Footer-Text zeigen dasselbe (MIT, siehe Korrektur unten)
- [ ] Feature-Karten als `.glass-card`, nicht als reine Textliste
- [ ] FAQ ist ein funktionierendes Accordion (klickbar, animiert auf/zu)
- [ ] Footer zeigt echte GitHub-Zahlen (Stars/Release/Commit), nicht Platzhaltertext
- [ ] `prefers-reduced-motion` tatsächlich getestet (System-Einstellung umschalten, nicht nur Media Query im Code vorhanden)

## Layout-Grundgerüst – wahrscheinliche gemeinsame Ursache mehrerer Bugs

Sowohl "Download-Anker landet an komischer Stelle" als auch "Elemente überlagern sich / nicht zentriert auf den OS-Seiten" haben typischerweise **dieselbe** Ursache: ein `position: sticky`/`fixed` Header, für den kein Platz reserviert wurde. Konkret beheben, für **alle** Seiten (Startseite + Windows/macOS/Linux) einheitlich, nicht pro Seite einzeln geflickt:

1. Jedes Element mit `id`, zu dem gescrollt wird (`#download`, `#funktionen`, `#so-funktionierts`, `#faq`), bekommt `scroll-margin-top: <Header-Höhe + 16px>` (z. B. `scroll-margin-top: 96px` bei 80px Header-Höhe). Ohne das scrollt der Browser technisch korrekt, aber der Sticky-Header verdeckt den oberen Teil des Ziels – genau das erklärt "landet an komischer Stelle", obwohl der Anker selbst stimmt.
2. Ein gemeinsamer Seiten-Container (`<Layout>`), den **alle vier Seiten** verwenden: `max-width: 1120px; margin-inline: auto; padding-inline: 24px;` – zentriert konsistent, verhindert die "nicht zentriert"-Beschwerde auf den OS-Seiten.
3. Falls der Header tatsächlich fixed (nicht nur sticky) positioniert ist: `<main>` braucht `padding-top` in Höhe des Headers, sonst überlappt der Header den ersten Inhalt jeder Seite – das erklärt "Elemente überlagern sich".

Diese drei Punkte einmal im Layout beheben und auf allen vier Seiten prüfen, nicht nur auf der Startseite.

## OS-Unterseiten (Windows/macOS/Linux) – Formatierung reparieren + Verbesserungen

- Alle drei Seiten nutzen denselben `<Layout>`-Container wie oben (behebt Zentrierung/Überlagerung).
- **OS-Umschalter oben auf jeder der drei Seiten:** drei kleine Tabs/Pills ("Windows" / "macOS" / "Linux"), aktueller Tab hervorgehoben, führt direkt zur jeweils anderen Seite – verhindert, dass jemand, der auf der falschen Seite landet, erst zurück zur Startseite muss.
- **Version, Dateigröße, Systemanforderung** unter jedem Download-Button, aus denselben zur Build-Zeit abgerufenen GitHub-Release-Daten wie im Footer (keine zweite Datenquelle): z. B. "v1.2.0 · 84 MB · Windows 10 oder neuer".
- **Code-/Terminal-Blöcke brauchen einen Kopieren-Button:** kleine wiederverwendbare Komponente (`<CodeBlock>` o. ä.), Lucide-"copy"-Icon oben rechts im Block, `navigator.clipboard.writeText(...)` bei Klick, kurzes visuelles Feedback (Icon wechselt kurz zu "check", z. B. 1,5 s). Betrifft insbesondere die macOS-Seite (Terminal-Befehl für Gatekeeper/Quarantäne-Attribut).
- **macOS-Seite, ruhigere Formulierung vor dem Terminal-Befehl:** kurz erklären, warum der Schritt nötig ist, statt nur den Befehl hinzuwerfen – z. B. "Thesarium ist noch nicht kostenpflichtig code-signiert, macOS zeigt deshalb beim ersten Start eine Warnung. Einmalig folgenden Befehl im Terminal ausführen:" – beruhigend statt alarmierend, kein Verweis auf eine separate FAQ nötig, die Erklärung steht direkt davor.
- Der Inhalt des Terminal-Befehls bleibt **statischer Text im Repo**, niemals dynamisch/aus externer Quelle zusammengesetzt – Sicherheitsprinzip, siehe Abschnitt "Sicherheit" unten.

```css
--petrol: #123138;       /* primär, Sidebar-äquivalent, Buttons */
--petrol-light: #1d4750; /* Verläufe, sekundäre Akzente */
--charcoal: #262321;     /* Fließtext */
--brick: #b6503a;        /* negativ/Warnung */
--sage: #6f9a6d;         /* positiv/Erfolg */
--gold: #b79a5b;         /* dritter Akzent */
--slate: #6b7a80;        /* neutral */
--paper: #f3efe4;        /* Seitenhintergrund */
--card: #fffdf8;         /* Flächen */
--radius-lg: 16px; --radius-sm: 8px; --radius-pill: 20px;
--font-serif: 'Fraunces', Georgia, serif;   /* Headlines, Google Fonts (500) */
--font-sans: 'Inter', -apple-system, sans-serif; /* Fließtext/UI, 400/500/600/700 */
--font-mono: 'IBM Plex Mono', Consolas, monospace; /* JEDER Geldbetrag/Prozentwert */
```

Google Fonts: Fraunces (500), Inter (400/500/600/700), IBM Plex Mono (400/500) – per `<link>` im Astro-Layout einbinden, `font-display: swap`.

**Tailwind bleibt erhalten.** Die Werte oben zusätzlich in `tailwind.config.mjs` unter `theme.extend` eintragen, damit sie als Utility-Klassen nutzbar sind (`bg-petrol`, `text-slate`, `font-serif`, `rounded-lg` etc.):

```js
// tailwind.config.mjs, theme.extend ergänzen (bestehende Config nicht überschreiben)
colors: {
  petrol: '#123138', 'petrol-light': '#1d4750', charcoal: '#262321',
  brick: '#b6503a', sage: '#6f9a6d', gold: '#b79a5b', slate: '#6b7a80',
  paper: '#f3efe4', card: '#fffdf8',
},
fontFamily: {
  serif: ['Fraunces', 'Georgia', 'serif'],
  sans: ['Inter', '-apple-system', 'sans-serif'],
  mono: ['"IBM Plex Mono"', 'Consolas', 'monospace'],
},
```

Die CSS-Variablen (`:root { --petrol: ...; }`) zusätzlich in einer kleinen `src/styles/tokens.css` anlegen – für die Dinge, die Tailwind-Utilities nicht abdecken (Keyframes, `backdrop-filter`-Kombination in `.glass-card`, SVG-`stroke`-Werte). Beide Systeme koexistieren, keins ersetzt das andere.

## Design-Sprache: "Warmes Glas"

Apples durchscheinende Ebenen-Optik, übersetzt in Thesariums warme Töne statt Apples Kühl-Palette. Verbindliches Karten-Muster, überall verwendet (Hero-Karten, Feature-Karten, FAQ-Panels – nicht nur im Hero):

```css
.glass-card {
  background: rgba(255, 253, 248, 0.62);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(18, 49, 56, 0.10);
  border-radius: var(--radius-lg);
  box-shadow: 0 8px 32px rgba(18, 49, 56, 0.08);
}
```

Maximal 3 gleichzeitig sichtbare `backdrop-filter`-Ebenen pro Viewport (Performance, siehe unten) – zusätzliche dekorative Flächen im Hintergrund ohne Blur lösen, nur mit Transparenz/Farbe.

## Assets (fertig, liegen bereit – nicht neu erzeugen)

- `assets/thesarium-dashboard-dummy.svg` + `.png` + `@2x.png` – Dummy-Screenshot der Übersichtsseite (Sankey-Geldfluss, Donut-Kategorien, KPI-Karten, Transaktionsliste, mit den Design-Tokens oben gebaut). Verwenden für: Hero-Screenshot, Screenshots-Sektion. Deutlich als vorläufig markieren im HTML-Kommentar (`<!-- Platzhalter, ersetzen sobald echte Screenshots vorliegen -->`), aber **nicht** visuell als "Platzhalter" kennzeichnen (kein Wasserzeichen, kein "Demo"-Stempel) – soll wie ein echter Screenshot wirken.
- Logo: `thesarium-logo.svg`, bereits im Repo (Bugfix siehe oben).

## Hero

Volle Bildschirmhöhe (`min-height: 100vh`). Zweispaltig, Headline links, Notebook-Mockup rechts.

**Hintergrund:** `--paper`, plus zwei sehr dezente radiale Verläufe (`radial-gradient`, je < 8 % Deckkraft): Petrol-Ton oben rechts, Gold-Ton unten links. Kein sichtbares Raster.

**Copy (exakt, nicht umformulieren):**

```
Headline (Fraunces 500, --charcoal, max. 2 Zeilen):
"Klarheit über dein Geld.
Bleibt bei dir – sonst nirgends."

Subhead (Inter 400, --slate, darunter):
"Die kostenlose, lokale Finanz-App für Deutschland. CSV-Import,
automatische Kategorisierung, Budgets und Steuer-Vorbereitung –
ohne Cloud, ohne Abo, ohne Konto."

Primär-CTA-Zeile (ersetzt einen einzelnen "Jetzt herunterladen"-Button – drei gleichrangige Buttons, id="download" auf diesem Container, dahin scrollt der Header-Link):
[Windows-Icon] Windows   [Apple-Icon] macOS   [Linux-Icon/Tux] Linux
(alle drei optisch identisch: gefüllt, --petrol Hintergrund, --paper Text)

Sekundär-CTA (Ghost, --petrol Rand + Text, unter der Button-Reihe):
"Quellcode ansehen"

Vertrauenszeile (klein, --slate, direkt darunter):
"Kostenlos für immer. Kein Konto, keine Cloud, kein Abo."
```

**Rechts:** schlanker SVG-Notebook-Rahmen (selbst bauen, kein Foto-Bezel – Charcoal/Petrol-Töne, ca. 8–10px Randstärke, leicht abgerundete Ecken), Bildschirminhalt = `thesarium-dashboard-dummy.svg`, nimmt ca. 70 % der Hero-Fläche ein. Davor/darüber ragend: **drei `.glass-card`-Elemente**, Inhalt und Position exakt:

```
Karte 1 "Budget" (oben links, leicht über den Notebook-Rand ragend):
  Label "Budget Lebensmittel" (--slate, 12px)
  Wert "312 € / 400 €" (--font-mono, --charcoal, 20px)
  Fortschrittsbalken 78%, Füllfarbe --sage

Karte 2 "Kontostand" (mittig rechts, leicht versetzt):
  Label "Kontostand gesamt" (--slate, 12px)
  Wert "24.180 €" (--font-mono, --petrol, 22px)
  Delta "+2,4 %" (--sage, 12px)

Karte 3 "Monatsübersicht" (unten links, teilweise unter dem Notebook):
  Label "Ausgaben August" (--slate, 12px)
  Wert "2.180 €" (--font-mono, --brick, 20px)
  kleiner Mini-Donut (3 Segmente, --slate/--gold/--sage) daneben, 32px Durchmesser
```

Floating-Animation: jede Karte eigene Dauer (6s/8s/10s) und Phase, ausschließlich `transform: translateY(±6px)` + `opacity`, `ease-in-out`, `infinite alternate`. Nie `filter`/`top`/`left` animieren.

## Datenfluss-Motiv – gestrichen als eigenständiges Element

**Korrektur:** die freistehende animierte SVG-Linien-/Punkt-Animation zwischen Hero-Elementen und "So funktioniert's" entfällt. Grund: `offset-path`/`offset-distance` hat uneinheitliche Browser-Unterstützung, und das Motiv existiert bereits im Dummy-Screenshot selbst (Sankey-Diagramm) – eine zusätzliche Deko-Ebene bringt kaum zusätzliches Verständnis für reales Umsetzungsrisiko. Passt nicht zum Leitprinzip "Einfachheit/Performance vor visueller Vollständigkeit" oben. Falls im "So funktioniert's"-Bereich unten eine Verbindung zwischen den drei Schritten gewünscht ist: eine einfache, statische SVG-Linie ohne Animation reicht, keine Punktbewegung.

## Trust-Leiste (direkt unter dem Hero, schmaler Streifen)

Vier Punkte, Icons aus Lucide, Text exakt:

```
✓ 100 % lokal – keine Cloud-Speicherung deiner Finanzdaten
✓ Keine Kontodaten an Dritte – Import per CSV/Excel, keine Bankverbindung
✓ Open Source – der komplette Code ist einsehbar
✓ Kostenlos – für immer, keine Abos, keine Werbung
```

## Features (maximal 6 Karten, `.glass-card`, Lucide-Icon + Titel + Text, exakt)

```
1. Icon: upload | Import & Kategorisierung
   "CSV oder Excel rein, Ordnung raus. Thesarium erkennt Händler und
   Kategorien automatisch – lernt dabei aus deinen eigenen Korrekturen."

2. Icon: repeat | Verträge & Wiederkehrendes
   "Alle Abos und Daueraufträge an einem Ort. Thesarium erkennt
   wiederkehrende Zahlungen automatisch aus deinen Buchungen."

3. Icon: piggy-bank | Sparen nach Zweck
   "Ob Rücklage, Urlaub oder Depot – jedes Sparziel sichtbar,
   mit echtem Fortschritt statt vager Vorsätze."

4. Icon: gauge | Budgets
   "Grenzen setzen, die du auch einhältst – weil du sie siehst,
   bevor der Monat vorbei ist."

5. Icon: file-text | Steuer-Vorbereitung
   "Die Belege für deinen Steuerberater, schon sortiert.
   Kein Ordner-Chaos im März."

6. Icon: calculator | Finanz-Rechner
   "FIRE, Zinseszins, Entnahmeplan – rechne durch, was dein Geld
   in 10, 20, 30 Jahren für dich tun kann."
```

Hover: `translateY(-2px)` + Schatten-Intensität leicht erhöht, keine Farbänderung.

## "So funktioniert's" (3 Schritte)

```
1. CSV oder Excel exportieren
   "Aus deinem Online-Banking, in ein paar Klicks. Thesarium liest
   die gängigen deutschen Bankformate."

2. Automatisch einordnen lassen
   "Thesarium erkennt Händler, Kategorien und wiederkehrende Zahlungen –
   lokal, ohne dass irgendwas dein Gerät verlässt."

3. Alles auf einen Blick sehen
   "Konten, Budgets, Sparziele und Steuer-Unterlagen – ein Überblick
   statt zehn Excel-Tabellen."
```

## Screenshots-Sektion

Überschrift: "So sieht Thesarium aus". `thesarium-dashboard-dummy.svg` groß, im selben SVG-Notebook-Rahmen wie im Hero (Komponente wiederverwenden). Kein Smartphone-Rahmen.

## FAQ (Accordion, exakter Inhalt)

```
Ist Thesarium wirklich kostenlos?
"Ja, vollständig und für immer. Kein Abo, keine Pro-Version,
keine versteckten Kosten. Thesarium ist Open Source und bleibt es."

Wo werden meine Daten gespeichert?
"Ausschließlich auf deinem Gerät, in einer lokalen Datenbank.
Thesarium hat keine Cloud, keinen Server und kein Login."

Verbindet sich Thesarium mit meiner Bank?
"Nein, bewusst nicht. Du exportierst deine Umsätze als CSV oder Excel
aus deinem Online-Banking und importierst sie manuell – so bleibt die
Kontrolle bei dir, ohne dass du Bankzugangsdaten irgendwo hinterlegst."

Für welche Betriebssysteme gibt es Thesarium?
"Windows, macOS und Linux."

Ist der Code einsehbar?
"Ja, vollständig. Thesarium ist Open Source – du kannst jede Zeile
Code auf GitHub nachlesen."

Unterstützt Thesarium andere Sprachen als Deutsch?
"Aktuell ist Thesarium bewusst auf den deutschen Finanz- und
Steuerkontext ausgelegt. Weitere Sprachen sind vorbereitet,
aber noch nicht aktiv."
```

Toggle: Höhe/Opacity-Transition per CSS, minimales Vanilla-JS nur für den offen/geschlossen-State.

## Footer

Tagline: "Thesarium – deine Finanzen, ganz bei dir." Darunter: Lizenz-Hinweis, Links zu Issues/Discussions (bestehende Templates wiederverwenden).

**Jahr im Footer:** dynamisch generieren (`new Date().getFullYear()` zur Build-Zeit in der Astro-Komponente), niemals hardcodiert – aktuell stand dort "2024".

**Lizenz-Korrektur:** Das Repo `Thesarium/Thesarium.github.io` hat aktuell GPL-3.0 als Lizenz, nicht MIT (per GitHub bestätigt). Das App-Repo `Thesarium/Thesarium` läuft unter MIT. Für Konsistenz: `LICENSE`-Datei in diesem Repo durch den MIT-Lizenztext ersetzen (Copyright-Zeile identisch zum App-Repo, `Anselm Josek`), erst danach den Footer-Text "MIT" schreiben – nicht nur den Footer-Text ändern, während GitHub weiterhin GPL-3.0 anzeigt.

**GitHub-Daten (Version, letzter Release, letzter Commit, Stars, Contributors):** Abruf **zur Build-Zeit** in Astro (`fetch` innerhalb der Astro-Komponente, läuft während `astro build` in der bestehenden GitHub Action), Ausgabe als statisches HTML. **Kein Client-seitiger Fetch** – sonst Verstoß gegen "kein unnötiges JavaScript" und Risiko des GitHub-API-Rate-Limits (60 Anfragen/Std./IP unauthentifiziert) bei echtem Besucherverkehr. Werte aktualisieren sich beim nächsten Deploy, nicht live – für diese Kennzahlen unproblematisch.

## Scroll-Animationen (allgemein)

IntersectionObserver + CSS-Transition, kein Scroll-Framework:
- Sections: `translateY(40px) → 0`, `opacity 0 → 1` beim Eintritt in den Viewport.
- Zahlen (Trust-Leiste, KPI-Beispiele): Counter-Animation per `requestAnimationFrame`, keine Library.

## Performance & Accessibility (verbindlich)

- Lighthouse-Ziel > 98. Nur `transform`/`opacity` animieren, nie `filter`/`top`/`left`.
- Maximal 3 gleichzeitige `backdrop-filter`-Ebenen im Viewport.
- SVG statt PNG für Rahmen/Icons wo möglich.
- `@media (prefers-reduced-motion: reduce)`: alle Floating-/Scroll-/Linien-Animationen deaktivieren oder auf Endzustand springen, Inhalt bleibt vollständig sichtbar.
- Desktop-optimiert (kein Anspruch auf Mobile), aber kein hartes Layout-Kollabieren unter ~1280px.
- Kein GSAP, keine zusätzliche Animations-Library.

## Wenn etwas nicht geht

Nur bei echtem technischen Blocker (z. B. eine CSS-Eigenschaft in Zielbrowsern nicht unterstützt) selbst eine gleichwertige, einfachere Lösung wählen und kurz im Commit-Message begründen – nicht nachfragen, nicht das Feature komplett weglassen. Im Zweifel: die einfachere Variante wählen, siehe Leitprinzip oben.

## Vorab geklärte Fragen (nicht nochmal aufwerfen)

- **Styling:** Tailwind **behalten**, Design-Tokens zusätzlich in `tailwind.config.mjs` + `src/styles/tokens.css` (siehe oben) – siehe Korrektur ganz oben im Dokument, das war beim letzten Versuch andersrum falsch spezifiziert.
- **Assets:** keine weiteren Platzhalterbilder generieren, nur die drei `thesarium-dashboard-dummy.*`-Dateien verwenden.
- **Deploy:** bestehenden Workflow im Repo `Thesarium/Thesarium.github.io` unverändert weiterverwenden, nicht neu aufsetzen – nur sicherstellen, dass neue Assets/Pfade damit kompatibel sind.
- **Navigation:** schlanker Sticky-Header – Logo links, Anchor-Links "Funktionen" / "So funktioniert's" / "FAQ" mittig, GitHub-Icon-Link + kompakter "Herunterladen"-Button rechts. Transparent, bekommt erst beim Scrollen den `.glass-card`-Blur-Effekt (`backdrop-filter` erst ab `scrollY > 40px` per kleinem Scroll-Listener oder CSS `@scroll-timeline`, falls unterstützt). Gilt nur für die Startseite; die drei OS-Unterseiten bekommen denselben Header/Footer, aber keine eigene Hero-Umsetzung.
- **Internationalisierung:** nicht vorbereiten, ausschließlich Deutsch für den Launch.
- **GitHub-Daten:** natives `fetch()` in einer Astro-Komponente zur Build-Zeit, keine `node-fetch`-Dependency. Kein API-Token nötig (öffentliche Endpunkte, unauthentifiziertes Rate-Limit reicht für einen Build-Lauf pro Deploy).
- **Reduced Motion:** ausschließlich über `@media (prefers-reduced-motion: reduce)`, kein JS-Klassen-Toggle.

## Zusatz: rotierendes Kategorisierungs-Beispiel (Neufassung v2 – jetzt vollständig JS-frei)

**Korrektur:** die Crossfade-Version wurde ebenfalls fehlerhaft umgesetzt (Beispiele erscheinen alle gleichzeitig/gestapelt statt zu rotieren, Empfänger/Pfeil/Kategorie stehen auf drei Zeilen statt einer). Nach zwei fehlerhaften JS-Versionen in Folge: **komplett JS-frei per CSS-Keyframes**, damit ein Verdrahtungsfehler wie zuvor gar nicht mehr möglich ist.

**Struktur (eine Zeile, kein Zeilenumbruch):**

```html
<p class="carousel-label">Thesarium erkennt automatisch:</p>
<div class="carousel" aria-hidden="true">
  <span class="carousel-item"><span class="mono">Rewe Sagt Danke · 42,17 €</span> <span class="arrow">→</span> <span class="badge badge-gold">Lebensmittel</span></span>
  <span class="carousel-item"><span class="mono">Miete · 1.200,00 €</span> <span class="arrow">→</span> <span class="badge badge-slate">Wohnen</span></span>
  <span class="carousel-item"><span class="mono">Netflix · 12,99 €</span> <span class="arrow">→</span> <span class="badge badge-petrol-light">Freizeit</span></span>
  <span class="carousel-item"><span class="mono">Sparplan Depot · 250,00 €</span> <span class="arrow">→</span> <span class="badge badge-sage">Sparen</span></span>
</div>
```

**CSS (exakt diese Werte übernehmen, nicht neu berechnen):**

```css
.carousel {
  position: relative;
  height: 28px;             /* eine Textzeile, verhindert Layout-Sprung */
  overflow: hidden;
}
.carousel-item {
  position: absolute;
  inset: 0;
  display: inline-flex;     /* Empfänger, Pfeil, Badge in EINER Zeile */
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  font-size: 14px;
  opacity: 0;
  animation: carousel-cycle 12s infinite;
}
.carousel-item:nth-child(1) { animation-delay: 0s; }
.carousel-item:nth-child(2) { animation-delay: -9s; }
.carousel-item:nth-child(3) { animation-delay: -6s; }
.carousel-item:nth-child(4) { animation-delay: -3s; }

@keyframes carousel-cycle {
  0%   { opacity: 0; }
  4%   { opacity: 1; }
  21%  { opacity: 1; }
  25%  { opacity: 0; }
  100% { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .carousel-item { animation: none; opacity: 0; }
  .carousel-item:nth-child(1) { opacity: 1; } /* statisches erstes Beispiel */
}
```

Vier Elemente, gleiche Keyframes, nur `animation-delay` unterscheidet sie (negativer Delay = Phasenverschiebung, kein zweites Keyframe-Set nötig) – dadurch rotiert jedes Element automatisch in seinem 3-Sekunden-Fenster innerhalb des 12-Sekunden-Zyklus, garantiert nie zwei gleichzeitig sichtbar. `aria-hidden="true"` auf dem Container, da es eine rein illustrative Wiederholung von Inhalt ist, der im Feature-Bereich weiter unten bereits als Text existiert.

Bewusst **nicht** im Haupt-Headline verwenden – der feste, einzelne Satz dort ist Teil der ruhig-selbstbewussten Wirkung.

## Sicherheit

Realistisch eingeordnet: eine statische Astro-Seite auf GitHub Pages ohne Formulare, Login oder Backend hat eine kleine Angriffsfläche. Trotzdem sinnvoll:

- **Fonts selbst hosten statt Google-Fonts-CDN.** Thesariums eigentliche Kernaussage ist "nichts verlässt dein Gerät" – wenn die Marketing-Seite selbst bei jedem Aufruf `fonts.googleapis.com` kontaktiert (Google sieht damit Besucher-IPs), ist das ein kleiner Widerspruch zur eigenen Botschaft. Fraunces/Inter/IBM Plex Mono als Woff2-Dateien selbst im Repo ausliefern (`@font-face`), kein externer Font-Request mehr. Nebeneffekt: ein Request weniger, minimal schneller.
- **Terminal-Befehl auf der macOS-Seite bleibt statischer Text im Repo**, nie dynamisch aus einer externen Quelle zusammengesetzt oder templated – ein Nutzer, der Befehle von einer Website kopiert und im Terminal ausführt, muss sich auf genau diesen Text verlassen können.
- **Prüfsummen für die Downloads.** Da die Installer noch nicht code-signiert sind (siehe Backlog), zeigt Windows/macOS beim Ausführen Warnungen – ein SHA-256-Hash je Release-Datei (von der Build-Pipeline als `checksums.txt`-Release-Asset erzeugt) neben jedem Download-Button gibt sicherheitsbewussten Nutzern eine Möglichkeit, die Datei zu verifizieren. Kein Blocker für dieses Redesign, aber ein sinnvoller nächster Schritt – bei Bedarf separat einplanen.
- **Dependabot-Alerts** für dieses Repo aktivieren (Settings → Security, ein Klick, kostenlos) – öffentliches Repo, kleine zusätzliche Absicherung gegen kompromittierte Abhängigkeiten.
- **GitHub-Actions-Workflow-Berechtigungen minimal halten:** im Workflow explizit `permissions: contents: read, pages: write, id-token: write` statt der Standard-Vollrechte.
- HTTPS-Erzwingung in den Pages-Einstellungen ist bei GitHub Pages Standard – einmal in Settings → Pages prüfen, dass "Enforce HTTPS" aktiv ist.



1. `npm run build` fehlerfrei, `npm run dev` starten, jeden Punkt aus "Definition of Done" oben **im Browser** einzeln durchgehen – nicht nur im Code nachlesen.
2. Screenshot der neuen Seite neben `assets/thesarium-dashboard-dummy.png` halten – wirkt es erkennbar wie dieselbe Marke? Falls nicht: zuerst Petrol/Papier/Fraunces/Mono-Verhältnis prüfen, bevor an der Struktur weitergearbeitet wird.
3. Abschlussbericht enthält für jeden Punkt der Definition of Done eine explizite Zeile "erledigt, siehe [Datei:Zeile]" – ein Bericht ohne diese Zuordnung gilt als unvollständig.
