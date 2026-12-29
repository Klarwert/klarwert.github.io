/**
 * Texte der Bankseiten. Die Schritte kommen aus der App (guides.ts), hier steht, was darüber hinaus belegt ist:
 * die Kopfzeilen echter Exportdateien. Ein Test vergleicht sie mit denen, an denen die App ihren Import prüft.
 */
import type { Provider } from "@app/lib/providers/guides";
import guidesSource from "@app/lib/providers/guides.ts?raw";
import sync from "@app/locales/de/sync.json";
import { LINKS } from "./site";

export const HEADERS: Record<string, string> = {
  dkb: "Buchungsdatum;Wertstellung;Status;Zahlungspflichtige*r;Zahlungsempfänger*in;Verwendungszweck;Umsatztyp;IBAN;Betrag (€);Gläubiger-ID;Mandatsreferenz;Kundenreferenz",
  c24: "Transaktionstyp,Buchungsdatum,Karteneinsatz,Betrag,Zahlungsempfänger,IBAN,BIC,Verwendungszweck,Beschreibung,Kontonummer,Kontoname,Kategorie,Unterkategorie,Bargeldabhebung",
  comdirect: "Buchungstag;Wertstellung (Valuta);Vorgang;Buchungstext;Umsatz in EUR",
  sparkasse: "Auftragskonto;Buchungstag;Valutadatum;Buchungstext;Verwendungszweck;Glaeubiger ID;Mandatsreferenz;Kundenreferenz (End-to-End);Sammlerreferenz;Lastschrift Ursprungsbetrag;Auslagenersatz Ruecklastschrift;Beguenstigter/Zahlungspflichtiger;Kontonummer/IBAN;BIC (SWIFT-Code);Betrag;Waehrung;Info",
  volksbank: "Bezeichnung Auftragskonto;IBAN Auftragskonto;BIC Auftragskonto;Bankname Auftragskonto;Buchungstag;Valutadatum;Name Zahlungsbeteiligter;IBAN Zahlungsbeteiligter;BIC (SWIFT-Code) Zahlungsbeteiligter;Buchungstext;Verwendungszweck;Betrag;Waehrung;Saldo nach Buchung;Bemerkung;Gekennzeichneter Umsatz;Glaeubiger ID;Mandatsreferenz",
  ing: "Buchung;Wertstellungsdatum;Auftraggeber/Empfänger;Buchungstext;Verwendungszweck;Referenz;Saldo;Währung;Betrag;Währung",
  commerzbank: "Buchungstag;Wertstellung;Umsatzart;Buchungstext;Betrag;Währung;IBAN Kontoinhaber;Kategorie;Sender;Empfänger;Verwendungszweck",
  "deutsche-bank": "Buchungstag;Wert;Umsatzart;Begünstigter / Auftraggeber;Verwendungszweck;IBAN / Kontonummer;BIC;Kundenreferenz;Mandatsreferenz;Gläubiger ID;Fremde Gebühren;Betrag;Abweichender Empfänger;Anzahl der Aufträge;Anzahl der Schecks;Soll;Haben;Währung",
  n26: "Booking Date,Value Date,Partner Name,Partner Iban,Type,Payment Reference,Account Name,Amount (EUR),Original Amount,Original Currency,Exchange Rate",
  consorsbank: "Buchung;Valuta;Sender / Empfänger;IBAN;BIC;Buchungstext;Verwendungszweck;Kategorie;Stichwörter;Umsatz geteilt;Betrag;Währung",
  revolut: "Art,Produkt,Datum des Beginns,Datum des Abschlusses,Beschreibung,Betrag,Gebühr,Währung,Status,Kontostand",
  bunq: "Date;Interest Date;Amount;Account;Counterparty;Name;Description",
  paypal: "Datum,Uhrzeit,Zeitzone,Name,Typ,Status,Währung,Brutto,Gebühr,Netto,Absender E-Mail-Adresse,Empfänger E-Mail-Adresse,Transaktionscode,Lieferadresse,Adress-Status,Artikelbezeichnung",
  amex: "Datum,Beschreibung,Karteninhaber,Konto #,Betrag,Weitere Details,Erscheint auf Ihrer Abrechnung als,Adresse,Stadt,PLZ,Land,Betreff,Kategorie",
  "trade-republic": "datetime,date,account_type,category,type,asset_class,name,symbol,shares,price,amount,fee,tax,currency,original_amount,original_currency,fx_rate,description,transaction_id,counterparty_name,counterparty_iban,payment_reference,mcc_code",
  scalable: "date;time;status;reference;description;assetType;type;isin;shares;price;amount;fee;tax;currency",
  flatex: "Nummer;Buchtag;Valuta;ISIN;Bezeichnung;Nominal;;Buchungsinformationen;TA-Nr.;Kurs;;Depot",
  degiro: "Datum,Uhrzeit,Produkt,ISIN,Referenzbörse,Ausführungsort,Anzahl,Kurs,,Wert in Lokalwährung,,Wert EUR,Wechselkurs,AutoFX-Gebühr,Transaktionsgebühren und/oder Fremdkosten EUR,Gesamt EUR,Order-ID,",
  "portfolio-performance": "Datum;Typ;Wert;Buchungswährung;Bruttobetrag;Währung Bruttobetrag;Wechselkurs;Gebühren;Steuern;Stück;ISIN;WKN;Ticker-Symbol;Wertpapiername;Notiz",
  finanzguru: "Buchungstag;Referenzkonto;Name Referenzkonto;Betrag;Kontostand;Waehrung;Beguenstigter/Auftraggeber;IBAN Beguenstigter/Auftraggeber;Verwendungszweck;E-Ref;Mandatsreferenz;Glaeubiger-ID;Analyse-Hauptkategorie;Analyse-Unterkategorie",
  bitpanda: "Transaction ID,Timestamp,Transaction Type,In/Out,Amount Fiat,Fiat,Amount Asset,Asset,Asset market price,Asset market price currency,Asset class,Product ID,Fee,Fee asset,Spread,Spread Currency,Tax Fiat",
  bitvavo: "Timezone,Date,Time,Type,Currency,Amount,Quote Currency,Quote Price,Received / Paid Currency,Received / Paid Amount,Fee currency,Fee amount,Status,Transaction ID,Address",
};
HEADERS.postbank = HEADERS["deutsche-bank"];

/** Was die wichtigsten Spalten bedeuten, der Reihe nach geprüft */
const MEANING: [RegExp, string][] = [
  [/^(Buchungsdatum|Buchungstag|Buchung|Buchtag|Booking Date|Datum|Date|date|Timestamp)$/, "Tag der Buchung"],
  [/^(Wertstellung.*|Valuta.*|Value Date|Interest Date|Datum des Abschlusses)$/, "Tag, ab dem der Betrag zählt"],
  [/^Wert$/, "Tag, ab dem der Betrag zählt"],
  [/^Zahlungsempfänger\*in$/, "Wer das Geld bekommt"],
  [/^(Zahlungsempfänger|Auftraggeber\/Empfänger|Beg(ü|ue)nstigter.*|Name Zahlungsbeteiligter|Sender \/ Empfänger|Partner Name|Empfänger|counterparty_name)$/, "Wer das Geld bekommt oder geschickt hat"],
  [/^Name$/, "Wer das Geld bekommt oder geschickt hat"],
  [/^Zahlungspflichtige\*r$/, "Wer bezahlt hat"],
  [/^(Verwendungszweck|Payment Reference)$/, "Der Text zur Zahlung"],
  [/^(Beschreibung|Description|Buchungstext)$/, "Der Text zur Buchung"],
  [/^(Betrag.*|Umsatz in EUR|Amount.*|amount)$/, "Der Betrag, Ausgaben mit Minus"],
  [/^Netto$/, "Der Betrag nach Gebühren, Ausgaben mit Minus"],
  [/^(Kategorie|Analyse-Hauptkategorie)$/, "Die Kategorie, die der Anbieter vergeben hat"],
  [/^(ISIN|isin|symbol)$/, "Die Kennnummer des Wertpapiers"],
  [/^(Wertpapiername|Bezeichnung|Produkt|name|Asset)$/, "Der Name des Wertpapiers"],
  [/^(Stück|Anzahl|Nominal|shares|Amount Asset)$/, "Wie viele Stücke"],
  [/^(Kurs|price|Quote Price|Asset market price)$/, "Der Preis je Stück"],
  [/^(Gebühr(en)?|fee|Fee|Fee amount|Transaktionsgebühren.*)$/, "Gebühren"],
  [/^(Steuern|tax|Tax Fiat)$/, "Einbehaltene Steuern"],
  [/^(Typ|type|Type|Transaction Type)$/, "Kauf, Verkauf oder etwas anderes"],
];
/** Bei Kontoauszügen heißen dieselben Spalten etwas anderes. */
const ACCOUNT_ONLY: Record<string, string> = { Typ: "Die Art der Zahlung", Type: "Die Art der Zahlung", Produkt: "", Gebühr: "Gebühren", name: "" };
/** Bei Depotdateien steht unter diesen Namen das Wertpapier oder dessen Wert. */
const DEPOT_ONLY: Record<string, string> = { Wert: "Der Betrag des Geschäfts", name: "Wertpapier oder Empfänger", Name: "", Amount: "Wie viele Stücke" };

export interface FileLayout { columns: { name: string; meaning: string }[]; count: number; separator: "Semikolon" | "Komma"; excelTrap: boolean }
export function layout(p: Provider): FileLayout | null {
  const header = HEADERS[p.id];
  if (!header) return null;
  const semicolon = header.includes(";");
  const names = header.split(semicolon ? ";" : ",").map((n) => n.trim()).filter(Boolean);
  const own = p.file === "account" ? ACCOUNT_ONLY : DEPOT_ONLY;
  const columns = [...new Set(names)].flatMap((name) => {
    const meaning = own[name] ?? MEANING.find(([pattern]) => pattern.test(name))?.[1];
    return meaning ? [{ name, meaning: p.id === "amex" && name === "Betrag" ? "Der Betrag. Ausgaben stehen hier ohne Minus" : meaning }] : [];
  });
  return { columns, count: names.length, separator: semicolon ? "Semikolon" : "Komma", excelTrap: !semicolon };
}

/** „Finanzen invest (früher finanzen.net zero)“ → „Finanzen invest“ */
export const shortName = (p: Provider): string => p.name.replace(/ \(.*\)$/, "");
const NOUN: Record<Provider["group"], string> = { bank: "Umsätze", card: "Umsätze", broker: "Transaktionen", crypto: "Transaktionen", app: "Daten" };
export const fileType = (p: Provider): "CSV" | "Excel-Datei" => (!p.steps.some(([de]) => /CSV/i.test(de)) && p.steps.some(([de]) => /Excel/.test(de)) ? "Excel-Datei" : "CSV");
/** Stand der Wege, wie er in der App steht: „Dezember 2026“ */
export const GUIDES_DATE = guidesSource.match(/Stand der Wege: (\p{L}+ \d{4})/u)?.[1] ?? "";

export function pageTexts(p: Provider) {
  const name = shortName(p);
  const noun = NOUN[p.group];
  const file = fileType(p);
  const base = `${name}: ${noun} als ${file} exportieren`;
  const search = p.id === "finanzen-zero" ? "finanzen.net zero: Transaktionen als CSV exportieren" : base;
  const inApp = /in der App|im Handy|Tippe/.test(p.steps[0][0]) && !/nicht in der App|Browser/.test(p.steps[0][0]);
  return {
    name,
    heading: base,
    title: `${search} (${GUIDES_DATE.split(" ")[1]})`.length < 60 ? `${search} (${GUIDES_DATE.split(" ")[1]})` : search,
    description: `So lädst du bei ${name} deine ${noun} als ${file} herunter, ${inApp ? "direkt in der App" : p.group === "app" ? "Schritt für Schritt" : "im Browser"}. ${p.steps.length} Schritte, Aufbau der Datei und häufige Fehler. Stand ${GUIDES_DATE}.`,
    noun,
    file,
  };
}

export interface Hint { title: string; text: string }
export function mistakes(p: Provider): Hint[] {
  const steps = p.steps.map(([de]) => de).join(" ");
  const note = p.note?.[0] ?? "";
  const file = layout(p);
  return [
    /nicht in der App|App gibt nur PDF/.test(steps) && { title: "In der App gesucht", text: "Den Export gibt es im Online-Banking im Browser, am besten am Computer." },
    /MT940/.test(steps) && { title: "MT940 gewählt", text: "Das ist ein Format für Buchhaltungsprogramme. Für Tabellen und Thesarium brauchst du CSV-CAMT." },
    /Tage|Monate|Jahre|zurückreichen/.test(note) && { title: "Zeitraum zu kurz", text: /letzten|höchstens \d+ Tage zurück/.test(note) ? `${note} Hol dir deshalb regelmäßig eine neue Datei.` : note },
    /höchstens 365 Tage/.test(steps) && { title: "Zeitraum zu kurz", text: "Eine Abfrage reicht höchstens 365 Tage. Führ sie für jedes Jahr einmal aus." },
    /nur ein Monat/.test(steps) && { title: "Nur ein Monat in der Datei", text: "So ist es voreingestellt. Ändere den Zeitraum, bevor du exportierst." },
    /Dividenden|Gebühren, Steuern/.test(note) && p.group === "broker" && { title: "Dividenden vermisst", text: `${note} Trag sie von Hand nach oder nimm sie aus den Abrechnungen.` },
    /EUR|anderen Währungen/.test(note) && { title: "Käufe in Dollar", text: note },
    { title: "PDF statt Tabelle", text: "Ein PDF ist zum Lesen da. Programme brauchen eine Tabelle, also CSV oder Excel." },
    file?.excelTrap && fileType(p) === "CSV" && { title: "In Excel steht alles in einer Spalte", text: "Die Datei trennt mit Kommas, ein deutsches Excel erwartet Semikolons. Öffne sie in Excel über „Daten“ und „Aus Text/CSV“ statt mit einem Doppelklick." },
    fileType(p) === "CSV" && { title: "Datei in Excel geändert", text: "Excel schreibt beim Speichern Datum und Beträge um. Gib die Datei so weiter, wie du sie geladen hast." },
  ].filter((h) => h !== false && h !== undefined) as Hint[];
}

export interface Way { label: string; text: string }
/** Geht es auch ohne Datei? Dieselbe Einteilung wie in der App. */
export function automatic(p: Provider): Way {
  if (p.connect?.provider === "enable_banking") return { label: "Automatisch", text: "Thesarium ruft dein Konto auf Wunsch von selbst ab, kostenlos über Enable Banking. Dafür legst du einmal einen eigenen Zugang an, das dauert etwa zehn Minuten." };
  if (p.connect?.provider === "comdirect") return { label: "Automatisch", text: "Thesarium ruft Konto und Depot über die offizielle Schnittstelle von comdirect ab. Den kostenlosen Zugang schaltest du im Online-Banking frei. Bei jedem Abruf verlangt comdirect eine TAN." };
  if (p.connect) return { label: "Automatisch", text: "Thesarium liest dein Depot über das offizielle Programm von Scalable. Du installierst es einmal und meldest dich im Terminal an. PRIME+ brauchst du dafür nicht." };
  if (p.fints && p.file === "none") return { label: "Automatisch", text: `Thesarium liest den Bestand bei ${shortName(p)} direkt über FinTS ab, mit aktuellen Kursen, aber ohne Käufe, Verkäufe oder Dividenden. Einen eigenen Zugang brauchst du dafür nicht, nur Anmeldename und PIN deines Online-Bankings. Manche Banken lassen ein neues Programm wie Thesarium erst einige Wochen nach dessen Erscheinen zu.` };
  if (p.fints) return { label: "Automatisch", text: `Thesarium ruft ${shortName(p)} direkt über FinTS ab, ohne Dienst dazwischen und ohne eigenen Zugang. Dafür reichen Anmeldename und PIN deines Online-Bankings. Manche Banken lassen ein neues Programm wie Thesarium erst einige Wochen nach dessen Erscheinen zu.` };
  if (p.group === "bank") return { label: "Meist automatisch", text: "Viele deutsche Banken kann Thesarium über Enable Banking von selbst abrufen, kostenlos. Ob deine dabei ist, siehst du in Thesarium, wenn du sie verbindest. Mit der Datei klappt es immer." };
  if (p.file === "none") return { label: "Von Hand", text: "" };
  return { label: "Per Datei", text: p.group === "app" ? "Beim Umzug genügt die Datei einmal. Danach holt Thesarium neue Buchungen von deiner Bank oder deinem Broker." : `Einen automatischen Abruf gibt es für ${shortName(p)} nicht. Hol dir ab und zu eine neue Datei. Was Thesarium schon kennt, überspringt es.` };
}

export interface ConnectStep { title: string; items: string[]; command?: string; link?: { text: string; url: string } }
/** Wie das Verbinden geht, mit den Texten aus der App. Eingaben zum Kopieren zeigt erst die App. */
export function connectSteps(p: Provider): ConnectStep[] {
  const name = shortName(p);
  const fill = (text: string) => text.replaceAll("{{bank}}", name);
  if (p.connect?.provider === "enable_banking") {
    const { setup, form, link, login } = sync.enableBanking;
    const own = (login.hint as Record<string, string>)[p.id];
    return [
      { title: setup.signIn, items: [setup.signInText], link: { text: "Zu Enable Banking", url: "https://enablebanking.com/cp/applications" } },
      { title: setup.form, items: [form.environment, form.key, "Die übrigen Felder füllst du mit den Texten, die Thesarium dir beim Verbinden zum Kopieren zeigt.", form.register.replace("auf diesen Knopf", "auf „Register“")] },
      { title: fill(link.title), items: [link.open, link.choose, link.login, link.every].map(fill) },
      { title: "In Thesarium verbinden", items: [`Wähl unter „Neue Daten holen“ ${name} und dann die heruntergeladene Datei aus.`, `Klick auf „Bei ${name} anmelden“. Es öffnet sich die Seite von Enable Banking. Dort gibst du deine Zugangsdaten ein, Enable Banking reicht sie an ${name} weiter. Thesarium bekommt sie nicht zu sehen.`, ...(own ? [own] : [])] },
    ];
  }
  if (p.connect?.provider === "comdirect") {
    const { activate, copy } = sync.comdirect;
    return [
      { title: activate.title, items: [activate.web, activate.path, activate.toggle] },
      { title: "API-Daten nach Thesarium kopieren", items: [`Wähl unter „Neue Daten holen“ comdirect. ${copy.hint}`] },
      { title: sync.comdirect.login.title, items: ["Gib Zugangsnummer und PIN ein und bestätige die TAN.", sync.comdirect.pinHint] },
    ];
  }
  if (p.connect?.provider === "scalable") {
    const { allow, install, login } = sync.scalable;
    return [
      { title: allow.title, items: [allow.web, allow.path, allow.toggle, allow.confirm] },
      { title: install.title, items: [`macOS: ${install.mac}`, `Windows: ${install.windows}`, `Linux: ${install.linux}`], link: { text: "Zu den Downloads von Scalable", url: "https://github.com/ScalableCapital/scalable-cli/releases/latest" } },
      { title: login.title, items: ["Öffne das Terminal, füge diesen Befehl ein und drücke Enter. Unter Windows beginnt er mit scalable-cli.exe statt sc.", login.after], command: "sc login --local-read-only" },
    ];
  }
  return [];
}

export const result = (p: Provider): string =>
  p.file === "account"
    ? "Thesarium ordnet die Buchungen in Kategorien ein, erkennt Verträge und Umbuchungen und zeigt dir, was diesen Monat noch übrig ist."
    : p.id === "trade-republic"
      ? "Thesarium füllt aus dieser einen Datei Verrechnungskonto und Depot und berechnet deine Rendite, zeit- und geldgewichtet."
      : "Thesarium berechnet aus deinen Käufen und Verkäufen die Rendite deines Depots, zeit- und geldgewichtet, und vergleicht sie mit jedem anderen Wertpapier.";

/** Kurze Auskunft in der Übersicht, wo es keine eigene Seite gibt */
export const shortInfo = (p: Provider): string =>
  p.fints && p.file === "none"
    ? "Direkt über FinTS automatisch: Bestand mit aktuellen Kursen, aber keine Käufe, Verkäufe oder Dividenden. Einen eigenen Zugang brauchst du nicht."
    : p.file === "none" || !p.unproven || /genauen Weg/.test(p.note?.[0] ?? "")
      ? (p.note?.[0] ?? p.steps[0]?.[0] ?? "")
      : "Es gibt einen Export. Wie die Datei aufgebaut ist, haben wir noch nicht geprüft.";
export const reportUrl = (p: Provider): string => `${LINKS.bug}&title=${encodeURIComponent(`Anleitung ${shortName(p)}: `)}`;
