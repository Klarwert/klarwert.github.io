/**
 * Seite „Sicherheit“. Maßgeblich sind SECURITY.md und docs/sicherheit.md der App.
 *
 * Die Website erscheint sofort, eine neue Fassung der App erst mit ihrem Release. Was es ab 0.2.4 gibt, steht deshalb
 * hinter `NEW` und kommt von selbst dazu, sobald .app/ diesen Stand enthält.
 */
import { existsSync } from "node:fs";
import { LINKS } from "./site";

const NEW = existsSync(".app/docs/sicherheit.md");
const since = (...text: string[]) => (NEW ? text : []);

export interface Section {
  id: string;
  title: string;
  /** Absätze, einfaches HTML ist erlaubt */
  text: string[];
  table?: { head: [string, string]; rows: [string, string][] };
  /** Absätze unter der Tabelle */
  after?: string[];
  link?: { text: string; url: string };
}

export const SECURITY = {
  title: "Wie Thesarium deine Finanzdaten schützt.",
  lead: "Deine Finanzdaten werden lokal auf deinem Rechner gespeichert und verschlüsselt. Hier steht, wie das geht, wer beim automatischen Abruf beteiligt ist und was Thesarium nicht leisten kann.",
  sections: [
    {
      id: "lokal",
      title: "Deine Daten bleiben lokal",
      text: [
        "Für automatische Bankabrufe werden die jeweils erforderlichen Daten verschlüsselt und über die von dir aktivierten Finanzdienstleister übertragen. Einen eigenen Thesarium-Cloudserver gibt es nicht.",
        "Es gibt auch kein Thesarium-Konto, keine Nutzungsstatistik und keine Absturzberichte an das Projekt.",
      ],
      link: { text: "Aufbau der App", url: LINKS.architecture },
    },
    {
      id: "verschluesselung",
      title: "Verschlüsselung und Schlüssel",
      text: [
        "Datenbank und Sicherungen sind mit SQLCipher und AES-256 verschlüsselt. Zugänge zu Banken liegen in einer eigenen Datei, auch sie mit AES-256. Den Schlüssel erzeugt Thesarium beim ersten Start aus Zufallszahlen. Wo er liegt, hängt von deinem System ab:",
      ],
      table: {
        head: ["System", "Wo der Schlüssel liegt"],
        rows: [
          ["macOS", "Im Schlüsselbund"],
          ["Windows", "In der Anmeldeinformationsverwaltung"],
          ["Linux", "Im Schlüsselbund der Arbeitsumgebung"],
          ["Linux ohne Schlüsselbund", "In einer Datei neben der Datenbank. Thesarium warnt dich und empfiehlt ein App-Passwort"],
          ["Mit App-Passwort, überall", "Nur noch mit deinem Passwort verschlüsselt. Ohne Passwort oder Wiederherstellungscode kommt niemand heran"],
        ],
      },
      after: since("Mit App-Passwort sperrt sich Thesarium nach einer Pause und zusammen mit deinem Bildschirm. Hat jemand deinen Wiederherstellungscode gesehen, erneuerst du ihn. Der alte öffnet Datenbank und Sicherungen dann nicht mehr."),
      link: { text: "Verschlüsselung im Detail", url: LINKS.encryption },
    },
    {
      id: "bankverbindungen",
      title: "Automatische Bankverbindungen",
      text: [
        "Ab Werk ist keine eingerichtet. Die meisten Banken fragt Thesarium über Enable Banking ab, viele auch direkt über FinTS, comdirect über dessen eigene Schnittstelle und Scalable Capital über dessen eigenes Programm.",
        "Thesarium liest nur. Adressen für Überweisungen und Orders fehlen auf der Liste dessen, was es überhaupt aufrufen kann. Bei comdirect und FinTS kommt es allein auf diese Liste an, denn einen reinen Lesezugang bieten die Banken nicht.",
      ],
      link: { text: "Wie der Abruf funktioniert", url: LINKS.sync },
    },
    {
      id: "dienste",
      title: "Externe Finanzdienstleister",
      text: ["Für Banken sind das Enable Banking, comdirect und Scalable Capital, über FinTS deine Bank direkt, für Kurse Yahoo Finance oder Alpaca und das Verzeichnis OpenFIGI. Wer dahintersteckt, was der Dienst erfährt und wie lange er es behält, steht beim Datenschutz."],
      link: { text: "Alle Dienste im Einzelnen", url: "/datenschutz/#dienste" },
    },
    {
      id: "berechtigungen",
      title: "Berechtigungen und Zugriffstoken",
      text: [
        "Über Enable Banking darf Thesarium Kontostände und Buchungen lesen, bis die Freigabe abläuft, meist nach 180 Tagen. Mit „Trennen“ beendest du sie vorher. Deine Buchungen bleiben.",
        ...since("Anmelden kannst du dich im eigenen Browser. Dort siehst du die Adresse, und dein Passwortmanager erkennt falsche Seiten. Wie lange die Freigabe gilt, wählst du selbst: 30 Tage, 90 Tage oder so lange, wie die Bank erlaubt."),
        "Banking-PIN und TAN speichert Thesarium nie. Schlüssel und API-Daten, die du für den automatischen Abruf hinterlegst, liegen verschlüsselt auf deinem Rechner. Thesarium zeigt sie danach nicht mehr an.",
        "Bei FinTS stoppt Thesarium nach zwei falschen PIN-Versuchen, bis du bestätigst, dass du dich bei deiner Bank anmelden konntest. So sperrt es dein Online-Banking nicht.",
        ...since("Unter Einstellungen → Sicherheit siehst du alle Verbindungen mit Weg, Rechten und Ablaufdatum. Dort schaltest du jede einzeln ab oder mit „Alle trennen“ alle auf einmal."),
      ],
      link: { text: "Umgang mit Zugangsdaten", url: LINKS.encryption },
    },
    {
      id: "netzwerk",
      title: "Netzwerkverbindungen",
      text: ["Für Banken, auch über FinTS, und für Kurse kennt Thesarium eine feste Liste von Adressen. Alles andere lehnt es ab, auch Umleitungen. Übertragen wird nur verschlüsselt."],
      link: { text: "Die Liste im Quelltext", url: LINKS.rulesList },
    },
    {
      id: "sicherungen",
      title: "Sicherungen",
      text: [
        "Jeden Tag entsteht eine verschlüsselte Sicherung. Thesarium behält die zehn neuesten und aus jedem der letzten zwölf Monate eine. Zugangsdaten zu Banken sind nicht enthalten.",
        "Auf Wunsch gibt es eine zweite Kopie in einem Ordner deiner Wahl. Die Backup-Datei wird lokal verschlüsselt und kann anschließend durch den ausgewählten Cloud-Dienst synchronisiert werden.",
        ...since("Jede neue Sicherung liest Thesarium zur Prüfung noch einmal ganz. Stimmt etwas nicht, sagt es Bescheid und löscht keine älteren."),
      ],
      link: { text: "Sicherungen in der Anleitung", url: `${LINKS.manual}#wo-liegen-meine-daten` },
    },
    {
      id: "updates",
      title: "Updates und Signaturen",
      text: [
        "Thesarium installiert ein Update nur auf deinen Klick. Jedes ist mit dem Schlüssel des Projekts unterschrieben. Passt die Unterschrift nicht oder ist die Version älter, bricht es ab.",
        "Apple und Microsoft haben die Installationsdateien nicht beglaubigt, das kostet Geld. Deshalb warnt dein Computer beim ersten Start. Ob deine Datei der auf GitHub gleicht, zeigt dir die <a href=\"/download/#pruefsummen\">Prüfsumme</a>.",
        ...since("Zu jeder Datei gibt es außerdem einen Herkunftsnachweis. Er belegt, dass GitHub sie aus dem öffentlichen Quelltext gebaut hat."),
      ],
      link: { text: "Wie Updates geprüft werden", url: LINKS.updates },
    },
    {
      id: "grenzen",
      title: "Bekannte Einschränkungen",
      text: [
        "Schadsoftware, die mit deinen Rechten läuft, kann sich den Schlüssel von deinem System holen wie Thesarium selbst. Mit App-Passwort gelingt ihr das nur, während Thesarium offen ist. Es ist freiwillig, aber empfohlen, wenn du Banken verbindest.",
        "Gleicht dein System den Ordner „Dokumente“ mit iCloud oder OneDrive ab, landen dort auch die Sicherungen. Sie sind verschlüsselt. Kontoauszüge und die Schlüsseldatei von Enable Banking in „Downloads“ sind dagegen lesbar. Lösch sie, wenn du sie nicht mehr brauchst.",
        "Tabellen, die du für Excel ausgibst, sind lesbar. Dafür sind sie da.",
        "Verlierst du Passwort und Wiederherstellungscode, sind die Daten verloren. Eine Hintertür gibt es nicht.",
      ],
      link: { text: "Wogegen Thesarium hilft und wogegen nicht", url: LINKS.security },
    },
    {
      id: "pruefungen",
      title: "Unabhängige Sicherheitsprüfungen",
      text: [
        "Bisher gab es keine. Der Quellcode ist öffentlich einsehbar. Das ermöglicht unabhängige Prüfungen, ersetzt jedoch keine externe Sicherheitszertifizierung oder einen unabhängigen Sicherheitsaudit.",
        "Bei jeder Änderung laufen die Tests auf macOS, Windows und Linux, und alle verwendeten Pakete werden auf bekannte Schwachstellen geprüft.",
      ],
      link: { text: "Ergebnisse der Tests", url: LINKS.checks },
    },
    {
      id: "melden",
      title: "Eine Sicherheitslücke melden",
      text: ["Bitte nicht als öffentliches Issue, sondern über den privaten Meldeweg auf GitHub. Du brauchst dafür ein GitHub-Konto. Häng keine echten Kontodaten oder Schlüssel an. Behobene Fehler stehen im Changelog."],
      link: { text: "Lücke privat melden", url: LINKS.report },
    },
    {
      id: "loeschen",
      title: "Deine Daten löschen",
      text: [
        "Unter Einstellungen → Daten & App. Thesarium entfernt die zugehörigen lokalen Daten und Schlüssel aus den verwalteten Speicherorten. Externe Sicherungen, Cloud-Kopien und Dateisystem-Snapshots müssen gegebenenfalls separat gelöscht werden.",
        `Freigaben bei deinen Banken beendet Thesarium dabei mit. Bist du gerade offline, gelten sie bis zu ihrem Enddatum weiter. Beenden kannst du sie dann <a href="${LINKS.consents}">bei Enable Banking</a>.`,
        "Auf einer SSD kann kein Programm garantieren, dass Gelöschtes sofort überschrieben ist. Reste der Datenbank sind verschlüsselt und nur mit deinem Wiederherstellungscode lesbar.",
      ],
      link: { text: "Thesarium entfernen", url: `${LINKS.manual}#thesarium-wieder-entfernen` },
    },
  ] satisfies Section[] as Section[],
  /** Technische Beschreibung mit allen Tests, sobald es sie veröffentlicht gibt */
  details: NEW ? { text: "Alles technisch genau, mit den Tests zu jedem Angriff", url: LINKS.securityDetails } : null,
};
