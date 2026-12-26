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
      { id: "was-ist-klarwert", q: "Was ist Klarwert?", a: ["Eine Finanz-App für den Computer. Sie zeigt Konten, Ausgaben, Depot und Sachwerte an einem Ort, rechnet nach, was dein Geld bringt, und speichert alles verschlüsselt auf deinem eigenen Rechner."] },
      { id: "was-kostet-klarwert", q: "Was kostet Klarwert, und warum ist es kostenlos?", home: true, a: ["Nichts. Es gibt keine Bezahlstufe, keine Werbung und kein Abo.", "Klarwert ist ein Open-Source-Projekt. Weil alles auf deinem Rechner läuft, gibt es keinen Server, den jemand bezahlen müsste. Auch der automatische Abruf ist kostenlos: Du legst dafür einmal deinen eigenen Zugang bei Enable Banking an."] },
      { id: "wer-steckt-dahinter", q: "Wer steckt dahinter?", a: [`Ein einzelner Entwickler und alle, die auf <a href="${LINKS.repo}">GitHub</a> mitarbeiten. Klarwert gehört keiner Bank und keinem Finanzdienst. Der ganze Quelltext ist öffentlich und steht unter der MIT-Lizenz.`] },
      { id: "laeuft-klarwert-auf-dem-handy", q: "Läuft Klarwert auf dem Handy?", a: ["Nein, Klarwert läuft auf macOS, Windows und Linux. Eine Fassung für iPhone oder Android gibt es nicht. Exporte aus Handy-Apps wie Trade Republic schickst du dir an den Computer."] },
      { id: "gibt-es-klarwert-auf-englisch", q: "Gibt es Klarwert auf Englisch?", a: ["Ja. Die App gibt es auf Deutsch und Englisch, umstellen kannst du das in den Einstellungen unter „Allgemein“. Nur diese Website ist bisher deutsch."] },
    ],
  },
  {
    title: "Sicherheit",
    items: [
      { id: "wo-liegen-meine-daten", q: "Wo liegen meine Daten?", home: true, a: ["In einer verschlüsselten Datei auf deinem Rechner. Den Schlüssel verwahrt der Schlüsselbund deines Systems. Kopiert jemand die Datei, kann er sie nicht lesen.", "Jeden Tag kommt eine ebenfalls verschlüsselte Sicherung nach <code>Dokumente/Klarwert/Backups</code>. Auf Wunsch legt Klarwert eine zweite Kopie in einen Ordner deiner Wahl."] },
      { id: "kann-klarwert-geld-ueberweisen", q: "Kann Klarwert Geld überweisen?", a: ["Nein. Klarwert liest nur. Es kann kein Geld bewegen und keine Orders aufgeben. Deine Banking-PIN und TANs speichert es nie."] },
      { id: "was-ist-der-wiederherstellungscode", q: "Was ist der Wiederherstellungscode?", a: ["Dein Ersatzschlüssel. Klarwert zeigt ihn dir am Anfang einmal. Druck ihn aus, speicher ihn als Datei oder leg ihn in deinen Passwortmanager.", "Du brauchst ihn nur, wenn dein Rechner kaputtgeht, du auf einen neuen umziehst oder dein App-Passwort vergisst. Später findest du ihn unter Einstellungen → Sicherheit."] },
      { id: "passwort-und-code-verloren", q: "Was, wenn ich Passwort und Code verliere?", a: ["Dann kommt niemand mehr an die Daten, auch das Projekt nicht. Es gibt keine Hintertür und keinen Server mit einer Kopie. Bewahr den Code deshalb getrennt vom Rechner auf.", "Ein App-Passwort ist freiwillig. Solange du keins festlegst, öffnet sich Klarwert über den Schlüsselbund deines Systems."] },
      { id: "was-uebertraegt-klarwert", q: "Was überträgt Klarwert ins Internet?", home: true, a: ["Ab Werk nichts. Jeden Abruf schaltest du einzeln ein.", `Beim Bankabruf gehen Kontonummern und Zeitraum an Enable Banking oder deine Bank. Beim Kursabruf erfährt Yahoo Finance oder Alpaca, welche Wertpapiere du hältst, aber keine Stückzahlen und Beträge. Kennt Yahoo ein Wertpapier nicht, geht seine ISIN an das Verzeichnis OpenFIGI. <a href="/datenschutz/">Alle Verbindungen im Einzelnen</a>`] },
    ],
  },
  {
    title: "Installieren",
    items: [
      { id: "warum-warnt-mein-computer", q: "Warum warnt mein Computer vor Klarwert?", home: true, a: ["Weil Klarwert kein kostenpflichtiges Zertifikat von Apple oder Microsoft hat. Die Warnung heißt „unbekannt“, nicht „gefährlich“. Sie kommt nur beim ersten Start.", `Die <a href="/download/">Download-Seite</a> zeigt dir für dein System, wo du klicken musst. Lade Klarwert nur von dort oder direkt von GitHub.`] },
      { id: "woran-erkenne-ich-die-echte-datei", q: "Woran erkenne ich die echte Datei?", a: [`An der Quelle und an der Prüfsumme. Alle Links auf dieser Seite führen zu den <a href="${LINKS.releases}">Releases auf GitHub</a>. GitHub berechnet dort für jede Datei eine SHA-256-Prüfsumme.`, `Auf der <a href="/download/#pruefsummen">Download-Seite</a> steht, wie du sie mit deiner Datei vergleichst.`] },
      { id: "wie-aktualisiere-ich-klarwert", q: "Wie aktualisiere ich Klarwert?", a: ["Lade die neue Version und installiere sie einfach über die alte. Deine Daten bleiben, vorher legt Klarwert eine Sicherung an.", "Klarwert aktualisiert sich nicht selbst. Auf Wunsch sagt es dir, wenn es eine neue Version gibt."] },
      { id: "wie-entferne-ich-klarwert", q: "Wie entferne ich Klarwert?", a: ["In der App unter Einstellungen → Daten & App → „Klarwert zurücksetzen oder entfernen“. Dort entscheidest du, ob deine Daten bleiben oder alles restlos verschwindet.", "Ziehst du die App am Mac nur in den Papierkorb, bleiben die Daten auf dem Rechner."] },
    ],
  },
  {
    title: "Banken und Depot",
    items: [
      { id: "welche-banken-gehen-automatisch", q: "Welche Banken gehen automatisch?", home: true, a: ["DKB, C24 und viele weitere über Enable Banking, dazu comdirect und Scalable Capital. Alles kostenlos.", `Für Enable Banking legst du einmalig einen eigenen Zugang an, das dauert etwa zehn Minuten. comdirect verlangt bei jedem Abruf eine TAN. So geht es Schritt für Schritt: <a href="/banken/dkb/#automatisch">DKB</a>, <a href="/banken/c24/#automatisch">C24</a>, <a href="/banken/comdirect/#automatisch">comdirect</a>, <a href="/banken/scalable/#automatisch">Scalable Capital</a>. Für alle anderen gibt es <a href="/banken/">${count} Anleitungen</a> zur richtigen Datei.`] },
      { id: "geht-trade-republic", q: "Geht Trade Republic?", home: true, a: [`Ja, über den Transaktionsexport aus der App. Eine Datei füllt Verrechnungskonto und Depot in einem Schritt. Einen automatischen Abruf gibt es nicht. <a href="/banken/trade-republic/">So bekommst du die Datei</a>`] },
      { id: "umzug-von-portfolio-performance", q: "Kann ich von Portfolio Performance umziehen?", a: [`Ja. Du exportierst dort „Depotumsätze“ und „Kontoumsätze“ und ziehst beide Dateien in Klarwert. Was sich nicht übernehmen lässt, siehst du vorher mit Grund. Das geht auch <a href="/banken/parqet/">von Parqet</a>. <a href="/banken/portfolio-performance/">Schritt für Schritt</a>`] },
      { id: "werden-buchungen-doppelt-importiert", q: "Werden Buchungen doppelt importiert?", a: ["Nein. Was Klarwert schon kennt, überspringt es, auch wenn eine Buchung erst aus einer Datei und später über den automatischen Abruf kommt. Du kannst dieselbe Datei also ruhig zweimal einlesen."] },
      { id: "hilft-klarwert-bei-der-steuer", q: "Hilft Klarwert bei der Steuererklärung?", a: ["Beim Sammeln, ja. Klarwert sortiert Ausgaben nach Steuerthemen und rechnet die Summen aus. Die Erklärung selbst füllst du in deinem gewohnten Programm aus. Klarwert ersetzt keine Steuerberatung."] },
    ],
  },
  {
    title: "Zukunft",
    items: [
      { id: "wenn-niemand-mehr-weiterentwickelt", q: "Was, wenn niemand mehr weiterentwickelt?", a: ["Dann läuft deine App trotzdem weiter. Sie braucht keinen Klarwert-Server, und deine Daten liegen bei dir. Der Import über Dateien funktioniert auch dann, der automatische Abruf nur, solange Banken ihre Schnittstellen nicht ändern.", "Du kannst jederzeit alles als Tabellen für Excel ausgeben. Und weil der Quelltext offen ist, darf ihn jeder weiterführen."] },
    ],
  },
];

export const HOME_QUESTIONS = FAQ.flatMap((g) => g.items).filter((q) => q.home);
export const QUESTION_COUNT = FAQ.reduce((sum, g) => sum + g.items.length, 0);
