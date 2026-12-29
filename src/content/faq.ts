/**
 * Alle Fragen. Die ersten Worte beantworten die Frage. `home` heißt: steht auch auf der Startseite.
 * `id` ist der Teil der Adresse hinter dem #, also nach dem Livegang nicht mehr ändern.
 */
import { count } from "../lib/anbieter";
import { LINKS } from "./site";

export interface Question {
  id: string;
  q: string;
  /** Absätze, einfaches HTML ist erlaubt */
  a: string[];
  home?: boolean;
}
export interface QuestionGroup { title: string; items: Question[] }

export const FAQ: QuestionGroup[] = [
  {
    title: "Grundlagen",
    items: [
      { id: "was-ist-thesarium", q: "Was ist Thesarium?", a: ["Eine Finanz-App für den Computer. Sie zeigt Konten, Ausgaben, Depot und Sachwerte an einem Ort, rechnet nach, was dein Geld bringt, und speichert alles verschlüsselt auf deinem eigenen Rechner."] },
      { id: "was-kostet-thesarium", q: "Was kostet Thesarium, und warum ist es kostenlos?", home: true, a: ["Nichts. Es gibt keine Bezahlstufe, keine Werbung und kein Abo.", "Thesarium ist ein Open-Source-Projekt. Weil alles auf deinem Rechner läuft, gibt es keinen Server, den jemand bezahlen müsste. Auch der automatische Abruf ist kostenlos: Du legst dafür einmal deinen eigenen Zugang bei Enable Banking an."] },
      { id: "wer-steckt-dahinter", q: "Wer steckt dahinter?", a: [`Ein einzelner Entwickler und alle, die auf <a href="${LINKS.repo}">GitHub</a> mitarbeiten. Thesarium gehört keiner Bank und keinem Finanzdienst. Der ganze Quelltext ist öffentlich und steht unter der MIT-Lizenz.`] },
      { id: "laeuft-thesarium-auf-dem-handy", q: "Läuft Thesarium auf dem Handy?", a: ["Nein, Thesarium läuft auf macOS, Windows und Linux. Eine Fassung für iPhone oder Android gibt es nicht. Exporte aus Handy-Apps wie Trade Republic schickst du dir an den Computer."] },
      { id: "gibt-es-thesarium-auf-englisch", q: "Gibt es Thesarium auf Englisch?", a: ["Ja. Die App gibt es auf Deutsch und Englisch, umstellen kannst du das in den Einstellungen unter „Allgemein“. Nur diese Website ist bisher deutsch."] },
    ],
  },
  {
    title: "Sicherheit",
    items: [
      { id: "wo-liegen-meine-daten", q: "Wo liegen meine Daten?", home: true, a: ["In einer verschlüsselten Datei auf deinem Rechner. Den Schlüssel verwahrt der Schlüsselbund deines Systems. Kopiert jemand nur die Datei, kann er sie nicht lesen.", "Jeden Tag kommt eine ebenfalls verschlüsselte Sicherung nach <code>Dokumente/Thesarium/Backups</code>. Auf Wunsch legt Thesarium eine zweite Kopie in einen Ordner deiner Wahl."] },
      { id: "kann-thesarium-geld-ueberweisen", q: "Kann Thesarium Geld überweisen?", a: ["Nein. Thesarium hat keine Funktion dafür und ruft bei Banken nur fest hinterlegte Adressen zum Lesen auf. Auch Orders gibt es nicht auf.", "Eine Besonderheit gibt es bei comdirect: Der Zugang dort kennt selbst keinen Lesemodus, die Sperre liegt in Thesarium. Bei FinTS schickt Thesarium nur Aufträge aus einer festen Liste, Überweisungen und Orders stehen gar nicht darauf. Bei Scalable Capital meldest du dich mit dem Zusatz <code>--local-read-only</code> nur zum Lesen an."] },
      { id: "speichert-thesarium-meine-pin", q: "Speichert Thesarium meine Banking-PIN?", a: ["Nein, auch keine TANs. Je nach Bank gibst du die PIN auf der Seite von Enable Banking, bei deiner Bank oder direkt in Thesarium ein, bei comdirect und bei FinTS immer in Thesarium. Dort bleibt sie nur im Arbeitsspeicher, bis du angemeldet oder abgerufen bist.", "Gespeichert wird, was der automatische Abruf braucht: der Schlüssel für Enable Banking, die API-Daten für comdirect oder Anmeldename und TAN-Verfahren für FinTS. Alles liegt verschlüsselt auf deinem Rechner und in keiner Sicherung."] },
      { id: "wurde-thesarium-unabhaengig-geprueft", q: "Hat jemand Unabhängiges die Sicherheit geprüft?", a: [`Bisher nicht. Der Quellcode ist öffentlich einsehbar. Das ermöglicht unabhängige Prüfungen, ersetzt jedoch keine externe Sicherheitszertifizierung oder einen unabhängigen Sicherheitsaudit. <a href="/sicherheit/">Wie Thesarium deine Daten schützt</a>`] },
      { id: "was-ist-der-wiederherstellungscode", q: "Was ist der Wiederherstellungscode?", a: ["Dein Ersatzschlüssel. Thesarium zeigt ihn dir am Anfang einmal. Druck ihn aus, speicher ihn als Datei oder leg ihn in deinen Passwortmanager.", "Du brauchst ihn nur, wenn dein Rechner kaputtgeht, du auf einen neuen umziehst oder dein App-Passwort vergisst. Später findest du ihn unter Einstellungen → Sicherheit."] },
      { id: "passwort-und-code-verloren", q: "Was, wenn ich Passwort und Code verliere?", a: ["Dann kommt niemand mehr an die Daten, auch das Projekt nicht. Es gibt keine Hintertür und keinen Server mit einer Kopie. Bewahr den Code deshalb getrennt vom Rechner auf.", "Ein App-Passwort ist freiwillig. Solange du keins festlegst, öffnet sich Thesarium über den Schlüsselbund deines Systems."] },
      { id: "was-uebertraegt-thesarium", q: "Was überträgt Thesarium ins Internet?", home: true, a: ["Ab Werk nichts. Jede Art von Verbindung schaltest du selbst ein.", `Beim Bankabruf gehen Kontonummern und Zeitraum an Enable Banking oder deine Bank. Enable Banking leitet auch die Buchungen weiter und sieht sie dabei. Bei vielen Banken gibst du auch deine Zugangsdaten auf der Seite von Enable Banking ein. Über FinTS gehen Anmeldename, PIN und Zeitraum direkt an den Server deiner Bank, ohne Dienst dazwischen. Beim Kursabruf erfährt Yahoo Finance oder Alpaca, welche Wertpapiere du hältst, aber keine Stückzahlen und Beträge. Kennt Yahoo ein Wertpapier nicht, geht seine ISIN oder WKN an das Verzeichnis OpenFIGI. <a href="/datenschutz/">Alle Verbindungen im Einzelnen</a>`] },
    ],
  },
  {
    title: "Installieren",
    items: [
      { id: "warum-warnt-mein-computer", q: "Warum warnt mein Computer vor Thesarium?", home: true, a: ["Weil Thesarium kein Zertifikat für Apple und Windows hat. Beide haben die App deshalb nicht geprüft, und dein Computer kann sie nicht einordnen. Die Warnung kommt nur beim ersten Start.", `Die <a href="/download/">Download-Seite</a> zeigt dir für dein System, wo du klicken musst. Öffne die Datei nur, wenn sie von dort oder direkt von GitHub stammt. Mit der <a href="/download/#pruefsummen">Prüfsumme</a> stellst du sicher, dass sie unterwegs nicht verändert wurde.`] },
      { id: "woran-erkenne-ich-die-echte-datei", q: "Woran erkenne ich die echte Datei?", a: [`An der Quelle und an der Prüfsumme. Alle Links auf dieser Seite führen zu den <a href="${LINKS.releases}">Releases auf GitHub</a>. GitHub berechnet dort für jede Datei eine SHA-256-Prüfsumme.`, `Auf der <a href="/download/#pruefsummen">Download-Seite</a> steht, wie du sie mit deiner Datei vergleichst. Stimmt sie, gleicht deine Datei der auf GitHub. Dass die aus dem offenen Quelltext gebaut wurde, belegt die Prüfsumme nicht.`] },
      { id: "wie-aktualisiere-ich-thesarium", q: "Wie aktualisiere ich Thesarium?", a: ["Mit einem Klick: Unter Einstellungen → Daten & App lädt „Jetzt aktualisieren“ die neue Version, prüft ihre Unterschrift und startet Thesarium neu. Deine Daten bleiben. Ändert die neue Version den Aufbau der Datenbank, legt Thesarium vorher eine Sicherung an.", "Von selbst installiert Thesarium nie etwas. Auf Wunsch sagt es dir beim Start, wenn es eine neue Version gibt. Hast du noch 0.2.2 oder älter, lädst du die neue Fassung einmal hier und installierst sie. Deine Daten bleiben."] },
      { id: "wie-entferne-ich-thesarium", q: "Wie entferne ich Thesarium?", a: ["In der App unter Einstellungen → Daten & App → „Thesarium zurücksetzen oder entfernen“. Dort entscheidest du, ob deine Daten bleiben oder mit verschwinden.", "Thesarium entfernt die zugehörigen lokalen Daten und Schlüssel aus den verwalteten Speicherorten. Externe Sicherungen, Cloud-Kopien und Dateisystem-Snapshots müssen gegebenenfalls separat gelöscht werden.", "Ziehst du die App am Mac nur in den Papierkorb, bleiben die Daten auf dem Rechner."] },
    ],
  },
  {
    title: "Banken und Depot",
    items: [
      { id: "welche-banken-gehen-automatisch", q: "Welche Banken gehen automatisch?", home: true, a: ["DKB, C24 und viele weitere über Enable Banking, dazu comdirect, rund 1.700 deutsche Banken direkt über FinTS und Scalable Capital. Alles kostenlos.", `Für Enable Banking legst du einmalig einen eigenen Zugang an, das dauert etwa zehn Minuten. comdirect verlangt bei jedem Abruf eine TAN, bei FinTS reichen Anmeldename und PIN. So geht es Schritt für Schritt: <a href="/banken/dkb/#automatisch">DKB</a>, <a href="/banken/c24/#automatisch">C24</a>, <a href="/banken/comdirect/#automatisch">comdirect</a>, <a href="/banken/scalable/#automatisch">Scalable Capital</a>. Für alle anderen gibt es <a href="/banken/">${count} Anleitungen</a> zur richtigen Datei.`] },
      { id: "was-ist-fints", q: "Was ist FinTS?", a: ["Eine Schnittstelle, die fast jede deutsche Bank anbietet, auch wenn sie sonst keine eigene Technik dafür hat. Thesarium spricht sie direkt an, ohne Dienst dazwischen. Du brauchst nur Anmeldename und PIN deines Online-Bankings, keinen eigenen Zugang.", "Beim Konto bekommst du Kontostand und Buchungen, beim Depot nur den Bestand mit aktuellen Kursen, aber keine Käufe, Verkäufe oder Dividenden. Manche Banken lassen ein neues Programm wie Thesarium erst einige Wochen nach dessen Erscheinen zu."] },
      { id: "geht-trade-republic", q: "Geht Trade Republic?", home: true, a: [`Ja, über den Transaktionsexport aus der App. Eine Datei füllt Verrechnungskonto und Depot in einem Schritt. Einen automatischen Abruf gibt es nicht. <a href="/banken/trade-republic/">So bekommst du die Datei</a>`] },
      { id: "umzug-von-portfolio-performance", q: "Kann ich von Portfolio Performance umziehen?", a: [`Ja. Du exportierst dort „Depotumsätze“ und „Kontoumsätze“ und ziehst beide Dateien in Thesarium. Was sich nicht übernehmen lässt, siehst du vorher mit Grund. Das geht auch <a href="/banken/parqet/">von Parqet</a>. <a href="/banken/portfolio-performance/">Schritt für Schritt</a>`] },
      { id: "werden-buchungen-doppelt-importiert", q: "Werden Buchungen doppelt importiert?", a: ["Nein. Was Thesarium schon kennt, überspringt es, auch wenn eine Buchung erst aus einer Datei und später über den automatischen Abruf kommt. Du kannst dieselbe Datei also ruhig zweimal einlesen."] },
      { id: "hilft-thesarium-bei-der-steuer", q: "Hilft Thesarium bei der Steuererklärung?", a: ["Beim Sammeln, ja. Thesarium sortiert Ausgaben nach Steuerthemen und rechnet die Summen aus. Die Erklärung selbst füllst du in deinem gewohnten Programm aus. Thesarium ersetzt keine Steuerberatung."] },
    ],
  },
  {
    title: "Zukunft",
    items: [
      { id: "wenn-niemand-mehr-weiterentwickelt", q: "Was, wenn niemand mehr weiterentwickelt?", a: ["Dann läuft deine App trotzdem weiter. Sie braucht keinen Thesarium-Server, und deine Daten liegen bei dir. Der Import über Dateien funktioniert auch dann, der automatische Abruf nur, solange Banken ihre Schnittstellen nicht ändern.", "Du kannst jederzeit alles als Tabellen für Excel ausgeben. Und weil der Quelltext offen ist, darf ihn jeder weiterführen."] },
    ],
  },
];

export const HOME_QUESTIONS = FAQ.flatMap((g) => g.items).filter((q) => q.home);
export const QUESTION_COUNT = FAQ.reduce((sum, g) => sum + g.items.length, 0);
