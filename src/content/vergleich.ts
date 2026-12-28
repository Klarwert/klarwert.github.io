/**
 * Vergleich mit anderen Programmen. Jede Angabe über andere hat eine Quelle, geprüft am Datum in CHECKED.
 * Was sich nicht belegen ließ, steht als null und erscheint als „keine Angabe gefunden“. Die Links prüft jede
 * Woche ein Lauf. Ändert sich ein Preis: hier anpassen und CHECKED neu setzen.
 */
export const CHECKED = "2026-12-25";

export interface Fact {
  text: string;
  source: string;
}
export type Feature = "preis" | "daten" | "konto" | "abruf" | "ausgaben" | "depot" | "offen" | "systeme" | "export";

export const FEATURES: Record<Feature, string> = {
  preis: "Preis",
  daten: "Wo liegen die Daten?",
  konto: "Konto nötig?",
  abruf: "Automatischer Abruf",
  ausgaben: "Ausgaben auswerten",
  depot: "Depot",
  offen: "Quelloffen",
  systeme: "Systeme",
  export: "Eigene Daten mitnehmen",
};

export interface Program {
  id: string;
  name: string;
  facts: Record<Feature, Fact | null>;
  /** Wann dieses Programm besser passt */
  better: string;
  betterSource: string;
  /** Wann Thesarium besser passt, nur aus belegten Unterschieden */
  thesarium: string;
  /** Name der Anleitung unter /banken/, falls es eine eigene Seite gibt */
  guide?: string;
}

const PP = "https://help.portfolio-performance.info/de/reference";
const FG = "https://hilfe.finanzguru.de/de/articles";
const FF = "https://www.finanzfluss.de/copilot";
const PQ = "https://parqet.com/de";
const GQ = "https://help.getquin.com/de/articles";
const MS = "https://support.microsoft.com/de-de/excel";

export const PROGRAMS: Program[] = [
  {
    id: "portfolio-performance",
    name: "Portfolio Performance",
    facts: {
      preis: { text: "Kostenlos. In der Handy-App schaltet Premium für 3 € im Monat oder 30 € im Jahr Dashboards frei.", source: "https://apps.apple.com/de/app/portfolio-performance/id6451118191" },
      daten: { text: "In einer Datei auf deinem Rechner, auf Wunsch verschlüsselt (AES-256).", source: `${PP}/file/save/` },
      konto: { text: "Nein. Nur ein freiwilliger Dienst für historische Kurse verlangt eins.", source: "https://www.portfolio-performance.app/privacy-policy" },
      abruf: { text: "Kurse ja. Buchungen kommen als PDF, CSV oder von Hand.", source: `${PP}/file/import/` },
      ausgaben: null,
      depot: { text: "Ja, mit zeitgewichteter Rendite und internem Zinsfuß über mehrere Depots.", source: "https://www.portfolio-performance.info/" },
      offen: { text: "Ja, Eclipse Public License 1.0.", source: "https://github.com/portfolio-performance/portfolio" },
      systeme: { text: "Windows, macOS und Linux. Dazu Apps für iPhone und Android zum Ansehen.", source: "https://www.portfolio-performance.info/download.html" },
      export: { text: "Ja, als CSV und XML.", source: `${PP}/file/export/` },
    },
    better: "Du willst nur dein Depot auswerten, und das bis ins Detail. Portfolio Performance liest PDF-Belege von mehr als 90 Banken und Brokern, Thesarium liest keine PDFs.",
    betterSource: `${PP}/file/import/pdf-import/`,
    thesarium: "Du möchtest neben dem Depot auch Konten, Ausgaben, Verträge und Budgets sehen.",
    guide: "portfolio-performance",
  },
  {
    id: "finanzguru",
    name: "Finanzguru",
    facts: {
      preis: { text: "Grundversion kostenlos, mit höchstens drei Monaten Buchungen. Plus kostet 0,99 € pro Woche.", source: "https://finanzguru.de/" },
      daten: { text: "Verschlüsselt in einem Rechenzentrum in Frankfurt.", source: "https://finanzguru.de/datenschutz" },
      konto: { text: "Ja, mit einem online-fähigen Girokonto.", source: "https://finanzguru.de/agb" },
      abruf: { text: "Ja, auch kostenlos. Laut Anbieter bei über 4.000 Banken und Anbietern.", source: `${FG}/1509506` },
      ausgaben: { text: "Ja, mit Kategorien und Verträgen. Statistik und Budgets gibt es mit Plus.", source: `${FG}/1509506` },
      depot: { text: "Lässt sich verbinden, in den Analysen aber nicht auswählen.", source: `${FG}/3130498` },
      offen: null,
      systeme: { text: "iPhone und Android, dazu Macs mit Apple-Chip.", source: "https://finanzguru.de/sicherheit" },
      export: { text: "Als Excel-Datei mit Plus, ohne Depot-Umsätze.", source: `${FG}/1491650` },
    },
    better: "Du willst alles auf dem Handy erledigen und Verträge direkt in der App kündigen. Thesarium gibt es nur für den Computer.",
    betterSource: "https://finanzguru.de/",
    thesarium: "Deine Buchungen sollen auf deinem Rechner bleiben, und du möchtest das Depot ausführlich auswerten.",
    guide: "finanzguru",
  },
  {
    id: "finanzfluss-copilot",
    name: "Finanzfluss Copilot",
    facts: {
      preis: { text: "Grundversion kostenlos. Plus kostet 8,99 € im Monat oder 69,99 € im Jahr.", source: `${FF}/hilfe/probeabonnement/` },
      daten: { text: "In Rechenzentren in Deutschland, teilweise in der EU verarbeitet.", source: `${FF}/sicherheit/` },
      konto: { text: "Ja, mit E-Mail-Adresse.", source: `${FF}/` },
      abruf: { text: "Ja, auch kostenlos. Laut Anbieter bei über 350 Anbietern.", source: `${FF}/preise/` },
      ausgaben: { text: "Ja, ein Haushaltsbuch ist in der Grundversion enthalten.", source: `${FF}/preise/` },
      depot: { text: "Ja, mit zeit- und geldgewichteter Rendite und Dividenden. Manche Auswertungen gibt es mit Plus.", source: `${FF}/hilfe/zeitgewichtete-rendite/` },
      offen: null,
      systeme: { text: "Browser, iPhone und Android.", source: `${FF}/` },
      export: { text: "Als CSV mit Plus.", source: `${FF}/hilfe/backup/` },
    },
    better: "Du möchtest am Handy und im Browser auf dieselben Daten schauen und deine Depots ohne eigene Einrichtung verbinden.",
    betterSource: `${FF}/preise/`,
    thesarium: "Du willst kein Konto beim Anbieter der App, deine Daten auf dem eigenen Rechner speichern und alle Auswertungen ohne Abo nutzen.",
  },
  {
    id: "parqet",
    name: "Parqet",
    facts: {
      preis: { text: "Basis kostenlos. Plus kostet 11,99 €, Investor 29,99 € im Monat.", source: `${PQ}/pricing` },
      daten: { text: "Auf Servern in Deutschland.", source: `${PQ}/data-protection` },
      konto: { text: "Ja.", source: `${PQ}/terms` },
      abruf: { text: "Ja, bei ausgewählten Brokern, auch kostenlos. Du startest ihn selbst.", source: `${PQ}/autosync` },
      ausgaben: null,
      depot: { text: "Ja, mit zeit- und geldgewichteter Rendite und Dividenden.", source: "https://faq.parqet.com/de/articles/871211-die-kennzahlen-im-dashboard-was-bedeutet-welche-zeile" },
      offen: null,
      systeme: { text: "Browser, iPhone und Android.", source: `${PQ}/pricing` },
      export: { text: "Als CSV mit Plus oder Investor.", source: "https://faq.parqet.com/de/articles/869437-aktivitaten-als-csv-exportieren" },
    },
    better: "Du willst dein Depot unterwegs sehen oder wissen, welche Einzelaktien in deinen ETFs stecken. Das zeigt X-Ray in den bezahlten Stufen, Thesarium kann es nicht.",
    betterSource: `${PQ}/pricing`,
    thesarium: "Du möchtest mehrere Depots ohne Abo auswerten und deine Konten und Ausgaben gleich dazu.",
    guide: "parqet",
  },
  {
    id: "getquin",
    name: "getquin",
    facts: {
      preis: { text: "Grundversion kostenlos. Premium kostet 89,99 €, Wealth 149,99 € im Jahr, zuzüglich Steuern.", source: "https://www.getquin.com/de/pricing/" },
      daten: { text: "Auf Servern in Deutschland und Europa.", source: "https://www.getquin.com/de/sicherheit/" },
      konto: { text: "Ja.", source: "https://www.getquin.com/de/general-terms-and-conditions/" },
      abruf: { text: "Ja, auch kostenlos.", source: "https://www.getquin.com/de/pricing/" },
      ausgaben: { text: "Ja, mit Kategorien und Sparrate.", source: `${GQ}/11568859-cashflow-ubersicht` },
      depot: { text: "Ja. Zeit- und geldgewichtete Rendite gibt es mit Premium.", source: `${GQ}/6817043-premium` },
      offen: null,
      systeme: { text: "Browser, iPhone und Android.", source: "https://www.getquin.com/de/" },
      export: { text: "Laut Hilfe derzeit nicht möglich.", source: `${GQ}/7044583-csv-export-des-portfolios` },
    },
    better: "Du möchtest Depot, Konten, Schulden und Versicherungen am Handy an einem Ort sehen.",
    betterSource: "https://apps.apple.com/de/app/getquin-portfolio-tracker/id1513629447",
    thesarium: "Du willst deine Daten jederzeit als Datei mitnehmen können und beide Renditen ohne Abo sehen.",
  },
  {
    id: "excel",
    name: "Excel",
    facts: {
      preis: { text: "Im Browser kostenlos. Microsoft 365 Single kostet 10 € im Monat oder 99 € im Jahr.", source: "https://www.microsoft.com/de-de/microsoft-365/buy/compare-all-microsoft-365-products" },
      daten: { text: "Du entscheidest: auf deinem Rechner oder bei OneDrive.", source: "https://support.microsoft.com/de-de/office/collab-files/save-your-files" },
      konto: { text: "Für die Fassung im Browser ja.", source: "https://www.microsoft.com/de-de/microsoft-365/free-office-online-for-the-web" },
      abruf: { text: "Microsofts eigene Bankanbindung „Money in Excel“ endete im Juni 2023. Umsätze kommen als CSV.", source: "https://support.microsoft.com/en-us/excel/end-of-support-for-money-in-excel-faq" },
      ausgaben: { text: "Ja, mit fertigen Vorlagen. Die Beträge trägst du selbst ein.", source: `${MS}/manage-your-household-budget-in-excel` },
      depot: { text: "Mit eigenen Formeln, zum Beispiel XINTZINSFUSS.", source: `${MS}/functions/xirr-function` },
      offen: null,
      systeme: { text: "Windows, macOS, Handys, Tablets und Browser.", source: "https://www.microsoft.com/de-de/microsoft-365/buy/compare-all-microsoft-365-products" },
      export: { text: "Ja, als Tabelle oder CSV.", source: `${MS}/get-started/import-or-export-text-txt-or-csv-files` },
    },
    better: "Du möchtest jede Formel selbst bestimmen und hast Freude an deiner eigenen Tabelle.",
    betterSource: `${MS}/manage-your-household-budget-in-excel`,
    thesarium: "Du hast genug vom Abtippen. Thesarium liest dieselben CSV-Dateien und ordnet die Buchungen selbst ein. Zurück nach Excel geht es jederzeit per Export.",
  },
];

/** Dieselben Merkmale für Thesarium, belegt durch die Dokumentation der App */
export const THESARIUM: Record<Feature, string> = {
  preis: "Kostenlos, ohne bezahlte Stufe.",
  daten: "Verschlüsselt auf deinem Rechner. Einen Thesarium-Server gibt es nicht.",
  konto: "Nein. Nur für den automatischen Abruf vieler Banken legst du einen kostenlosen Zugang bei Enable Banking an.",
  abruf: "Auf Wunsch: DKB, C24 und viele weitere Banken, comdirect und Scalable Capital. Alle anderen über eine Datei.",
  ausgaben: "Ja, mit Kategorien, Verträgen und Budgets.",
  depot: "Ja, mit zeit- und geldgewichteter Rendite, Dividenden und Verkäufen.",
  offen: "Ja, MIT-Lizenz.",
  systeme: "Windows, macOS und Linux. Keine Handy-App.",
  export: "Ja, als eine Datei oder als Tabellen für Excel.",
};
