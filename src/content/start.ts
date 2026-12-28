/** Texte der Startseite. Fragen stehen in faq.ts, der Kopf in hero.ts. */
import { count } from "../lib/anbieter";
import { release } from "../lib/release";

export const START = {
  title: "Thesarium: kostenlose Finanz-App für Konten und Depot",
  accounts: {
    title: "Jede Buchung findet ihren Platz.",
    text: "Thesarium ordnet Einkäufe, Miete und Gehalt von selbst ein. Es erkennt Verträge, Umbuchungen und was du gespart hast. Passt etwas nicht, änderst du es einmal und wählst „Immer“.",
    picture: "Die Übersicht: dein Vermögen im Verlauf, woraus es besteht und was diesen Monat noch verfügbar ist.",
    flow: { title: "Vom Diagramm zur Buchung", text: "Klick auf einen Zweig im Geldfluss, und du siehst die Buchungen dahinter. „Zurück“ bringt dich an dieselbe Stelle." },
    left: { title: "Was bleibt diesen Monat?", text: "Was schon da ist, was schon weg ist und welche Verträge noch abgehen. Thesarium zeigt die Rechnung gleich mit." },
  },
  depot: {
    title: "Was dein Depot wirklich bringt.",
    text: "Eine Zahl zeigt, wie gut deine Anlagen liefen. Die andere, was dein eigenes Geld daraus gemacht hat. Dazu Dividenden, Verkäufe und der Vergleich mit jedem anderen Wertpapier.",
    link: "Alles zum Depot",
    move: "Du nutzt Portfolio Performance oder Parqet? Dein Depot zieht mit um.",
  },
  calculators: {
    title: "Mieten oder kaufen? Rechne nach.",
    text: "Mit Nebenkosten, Steuern und Instandhaltung. Direkt hier im Browser, ohne Anmeldung, und nichts davon wird übertragen.",
    more: "Alle Annahmen ansehen",
  },
  banks: {
    title: "Deine Konten füllen sich von selbst.",
    text: `DKB, C24, comdirect, Scalable Capital und viele weitere holt Thesarium auf Wunsch selbst ab, kostenlos. Für Trade Republic und alle anderen genügt eine Datei. ${count} Anleitungen zeigen dir, wo du sie findest.`,
    link: `Alle ${count} Banken, Broker und Apps`,
  },
  privacy: {
    title: "Ab Werk fragt Thesarium nichts im Internet ab.",
    text: "Deine Finanzdaten werden lokal auf deinem Rechner gespeichert. Schaltest du Bankabruf oder Kurse ein, gehen die nötigen Daten verschlüsselt an den Dienst, den du wählst. Einen Thesarium-Server gibt es nicht.",
    facts: [
      { title: "Verschlüsselt", text: "Datenbank und Sicherungen sind mit AES-256 verschlüsselt. Den Schlüssel verwahrt dein System, auf Wunsch schützt ihn ein eigenes Passwort." },
      { title: "Nur lesen", text: "Thesarium kann kein Geld bewegen und keine Orders aufgeben. Banking-PIN und TAN speichert es nie. Zugänge für den automatischen Abruf liegen verschlüsselt auf deinem Rechner." },
      { title: "Nachprüfbar", text: "Der Quelltext ist öffentlich, unter der MIT-Lizenz. Das ermöglicht unabhängige Prüfungen, ersetzt aber keinen Sicherheitsaudit. Den gab es bisher nicht." },
    ],
    link: "Was wohin übertragen wird",
    protection: "Wie Thesarium deine Daten schützt",
  },
  about: {
    title: "Was ist Thesarium?",
    text: [
      "Thesarium ist eine Finanz-App für den Computer. Sie zeigt Konten, Ausgaben, Depot und Sachwerte an einem Ort und speichert alles verschlüsselt auf deinem eigenen Rechner.",
      "Sie ist kostenlos, quelloffen und kommt ohne Thesarium-Konto, Werbung und Cloud aus. Entwickelt wird sie als Open-Source-Projekt, Beiträge sind willkommen.",
    ],
    facts: [
      ["Art", "Programm für den Computer"],
      ["Preis", "0 €, ohne kostenpflichtige Stufe"],
      ["Lizenz", "MIT, Quelltext auf GitHub"],
      ["Systeme", "macOS, Windows und Linux"],
      ["Sprachen", "Deutsch und Englisch"],
      ["Speicherort", "dein Rechner, verschlüsselt mit AES-256"],
      ["Banken", "automatisch über Enable Banking, comdirect und Scalable Capital, alle anderen über eine Datei"],
      ["Depot", "ETFs, Aktien, Fonds und Krypto mit zeit- und geldgewichteter Rendite"],
      ["Version", `${release.version} vom ${release.dateText}`],
    ],
  },
  install: {
    title: "Laden, öffnen, loslegen.",
    text: "Beim ersten Start warnt dein Computer, weil Thesarium kein kostenpflichtiges Zertifikat hat. Die Download-Seite zeigt dir dafür jeden Klick.",
  },
  questions: { title: "Kurz gefragt", link: "Alle Fragen" },
};
