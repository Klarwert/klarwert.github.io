/** Texte der Rechnerseiten. Zahlen in den Beispielen kommen aus demselben Kern wie das Ergebnis darüber. */
import { VALUES_AS_OF } from "@app/lib/rechner/immobilieWerte";
import type { Values, View } from "../lib/rechner/gemeinsam";

const law = (path: string) => `https://www.gesetze-im-internet.de/${path}`;
export const VALUES_DATE = new Date(`${VALUES_AS_OF}-01T12:00:00Z`).toLocaleDateString("de-DE", { month: "long", year: "numeric", timeZone: "UTC" });

export interface CalculatorPage {
  id: string;
  name: string;
  /** Unter 60 Zeichen, Suchbegriff vorn */
  title: string;
  description: string;
  heading: string;
  lead: string;
  /** Ein Satz für Übersichten */
  short: string;
  considers: { title: string; text: string }[];
  formula: string[];
  /** Das Beispiel in Worten. `of` liest Zahlen aus dem Ergebnis, `v` aus den Vorgaben. */
  example: (of: (label: string) => string, v: (key: string) => string, view: View) => string[];
  sources: { label: string; url: string }[];
  questions: { id: string; q: string; a: string[] }[];
  related: string[];
}

const fundTax = [
  { label: "Teilfreistellung bei Aktienfonds, § 20 InvStG", url: law("invstg_2018/__20.html") },
  { label: "Abgeltungsteuer, § 32d EStG", url: law("estg/__32d.html") },
];
const propertyTax = [
  { label: "Vorabpauschale, § 18 InvStG", url: law("invstg_2018/__18.html") },
  { label: "Grunderwerbsteuer, § 11 GrEStG und die Sätze der Länder", url: law("grestg_1983/__11.html") },
  { label: "Sparer-Pauschbetrag, § 20 EStG", url: law("estg/__20.html") },
];

export const CALCULATORS: CalculatorPage[] = [
  {
    id: "mieten-oder-kaufen",
    name: "Mieten oder kaufen",
    title: "Mieten oder kaufen? Rechner mit Steuern und ETF",
    description: "Lohnt sich das Eigenheim? Der Rechner vergleicht Kaufen und Mieten samt Nebenkosten, Instandhaltung und Steuern. Kostenlos, ohne Anmeldung, im Browser.",
    heading: "Mieten oder kaufen?",
    lead: "Beide Seiten geben jeden Monat gleich viel aus. Wer günstiger wohnt, legt den Unterschied an. Erst dann ist der Vergleich fair.",
    short: "Eigenheim oder Miete: Womit hast du am Ende mehr?",
    considers: [
      { title: "Kaufnebenkosten", text: "Grunderwerbsteuer je Bundesland, Notar, Grundbuch und Makler. Dieses Geld ist am ersten Tag weg." },
      { title: "Instandhaltung und Verwaltung", text: "Dach, Heizung, Hausverwaltung: Kosten, die nur Eigentümer zahlen. Voreingestellt ist 1 % des Kaufpreises im Jahr bei Wohnungen, 1,2 % bei Häusern." },
      { title: "Anschlusszins", text: "Nach der Zinsbindung läuft der Kredit weiter, zu einem Zins, den heute niemand kennt. Du kannst ihn selbst einstellen." },
      { title: "Steuern auf den ETF", text: "Abgeltungsteuer, Vorabpauschale, Teilfreistellung und Freibetrag. Viele einfache Rechner lassen sie weg, dann sieht Mieten zu gut aus." },
      { title: "Verkauf am Ende", text: "Verglichen wird, was übrig bliebe, wenn du beides verkaufst: nach Restschuld, Maklerkosten und Steuern." },
    ],
    formula: [
      "Kaufen: Wert der Immobilie am Ende, minus Verkaufskosten, minus Restschuld.",
      "Mieten: Das Eigenkapital liegt von Anfang an im ETF. Dazu kommt jeden Monat, was Kaufen mehr kostet als Mieten. Am Ende gehen die Steuern ab.",
      "Ist Kaufen im Monat günstiger als Mieten, fließt der Unterschied auf dieser Seite in den ETF. Gerechnet wird Monat für Monat.",
    ],
    example: (of, v, view) => [
      `Eine Wohnung kostet ${v("homePrice")} €, eine vergleichbare zur Miete ${v("homeRent")} € kalt im Monat. Mit Nebenkosten und ${v("homeEquity")} € Eigenkapital brauchst du beim Kauf einen Kredit über ${of("Kredit")}.`,
      `Im ersten Monat kostet Kaufen ${of("Kaufen kostet im Monat")}: ${of("Kreditrate")} für den Kredit, ${of("Instandhaltung")} für Instandhaltung und ${of("Verwaltung")} für die Verwaltung. Mietest du stattdessen, fließt der Unterschied in einen ETF, das Eigenkapital gleich zu Beginn.`,
      `${view.lead} ist die Wohnung ${of("Wert der Immobilie")} wert. Davon gehen Restschuld (${of("Restschuld").replace("-", "")}) und Verkaufskosten (${of("Verkaufskosten").replace("-", "")}) ab. Das ETF-Depot steht bei ${of("ETF-Depot")}, davon gehen Steuern ab (${of("Steuern beim Verkauf").replace("-", "")}).`,
      `Ergebnis: ${view.verdict}.`,
    ],
    sources: [...propertyTax, ...fundTax],
    questions: [
      { id: "welche-miete", q: "Welche Miete soll ich eintragen?", a: ["Die Miete für eine vergleichbare Wohnung heute, nicht deine jetzige. Eine alte, günstige Miete verfälscht den Vergleich."] },
      { id: "ab-wann-kaufen", q: "Ab wann lohnt sich Kaufen?", a: ["Das steht unter „Wann kippt das Ergebnis?“. Dort siehst du, bei welcher Miete, welchem Kaufpreis oder welcher Wertsteigerung beides gleich gut wäre. Als Faustregel gilt: Kostet die Immobilie weniger als 20 Jahresmieten, spricht das für den Kauf, bei mehr als 30 dagegen."] },
      { id: "wie-lange-bleiben", q: "Wie lange sollte ich wohnen bleiben?", a: ["In den ersten Jahren hat ein Kauf seine Nebenkosten meist noch nicht wieder hereingeholt. Ändere den Zeitraum und schau, wie sich das Ergebnis verschiebt."] },
    ],
    related: ["immobilie-oder-etf", "zinseszins"],
  },
  {
    id: "immobilie-oder-etf",
    name: "Immobilie oder ETF",
    title: "Immobilie oder ETF? Rechner für Vermieter",
    description: "Wohnung kaufen und vermieten oder ETF? Der Rechner vergleicht nach Steuern, mit Abschreibung, Mietausfall und Kredit. Kostenlos und ohne Anmeldung.",
    heading: "Immobilie oder ETF?",
    lead: "Eine Wohnung kaufen und vermieten oder dasselbe Geld in einen ETF stecken. Verglichen wird, was nach Steuern übrig bleibt.",
    short: "Wohnung kaufen und vermieten oder das Geld in einen ETF stecken?",
    considers: [
      { title: "Deine Einkommensteuer", text: "Mieteinnahmen werden mit deinem persönlichen Steuersatz versteuert. Zinsen, Verwaltung und Reparaturen gehen vorher ab." },
      { title: "Abschreibung", text: "Den Wert des Gebäudes setzt du über Jahre von der Steuer ab: 2 % ab Baujahr 1925, 2,5 % davor, 3 % ab 2023." },
      { title: "Mietausfall und Reparaturen", text: "Leerstand, nicht gezahlte Mieten und Kosten, die du nicht auf die Mieter umlegen kannst." },
      { title: "Verkauf unter zehn Jahren", text: "Dann ist der Gewinn steuerpflichtig. Der Rechner zieht diese Steuer ab und weist darauf hin." },
      { title: "Zuzahlungen", text: "Reicht die Miete nicht für Rate und Kosten, zahlst du zu. Denselben Betrag bekommt im Vergleich der ETF." },
    ],
    formula: [
      "Immobilie: Verkaufserlös minus Restschuld und mögliche Steuer, dazu angelegte Überschüsse aus der Miete.",
      "ETF: Eigenkapital und jede Zuzahlung, verzinst mit der ETF-Rendite nach Kosten, minus Steuern beim Verkauf.",
      "Rendite auf dein Geld: der gleichbleibende Jahreszins, bei dem deine Einzahlungen genau den Betrag am Ende ergeben.",
    ],
    example: (of, v, view) => [
      `Eine Wohnung kostet ${v("rentalPrice")} € und bringt ${v("rentalRent")} € Kaltmiete im Monat. Du hast ${v("rentalEquity")} € Eigenkapital und einen Steuersatz von ${v("rentalTax")} %.`,
      `Im ersten Jahr nimmst du nach Mietausfall ${of("Miete")} ein. Zinsen, Tilgung, Verwaltung und Reparaturen kosten mehr. Auch nach der Steuer zahlst du ${of("Zuzahlung im Monat")} im Monat dazu. Denselben Betrag bekommt im Vergleich der ETF.`,
      `${view.lead} ist die Wohnung ${of("Wert der Immobilie")} wert, die Restschuld liegt bei ${of("Restschuld").replace("-", "")}. In den ETF hast du bis dahin ${of("Eingezahlt")} gesteckt, dazu kommen ${of("Gewinn nach Steuern")} Gewinn nach Steuern.`,
      `Ergebnis: ${view.verdict}.`,
    ],
    sources: [{ label: "Abschreibung von Gebäuden, § 7 EStG", url: law("estg/__7.html") }, { label: "Verkauf unter zehn Jahren, § 23 EStG", url: law("estg/__23.html") }, ...propertyTax, ...fundTax],
    questions: [
      { id: "was-ist-der-hebel", q: "Warum bringt die Immobilie oft die höhere Rendite?", a: ["Weil sie zum großen Teil mit geliehenem Geld gekauft ist. Steigt der Wert, gehört der Gewinn dir. Fällt er, trägst du den Verlust ebenfalls allein, und alles hängt an einem einzigen Objekt. Der ETF läuft in diesem Vergleich ohne Kredit."] },
      { id: "welcher-steuersatz", q: "Welchen Steuersatz trage ich ein?", a: ["Den Grenzsteuersatz, also die Steuer auf deinen letzten verdienten Euro. Bei rund 70.000 € zu versteuerndem Einkommen sind es 42 %."] },
      { id: "was-ist-die-nettomietrendite", q: "Was ist die Nettomietrendite?", a: ["Die Jahresmiete nach Mietausfall und Kosten, geteilt durch den Kaufpreis samt Nebenkosten. Kredit und Steuern stecken nicht darin. Sie eignet sich, um Wohnungen miteinander zu vergleichen."] },
    ],
    related: ["mieten-oder-kaufen", "zinseszins"],
  },
  {
    id: "finanziell-frei",
    name: "Finanziell frei",
    title: "Finanziell frei: Rechner mit Inflation und Steuern",
    description: "Wann reicht dein Geld, um davon zu leben? Der FIRE-Rechner nennt Jahr, nötiges Vermögen und Sparrate, in heutiger Kaufkraft und nach Steuern.",
    heading: "Wann bist du finanziell frei?",
    lead: "Ab wann dein Geld für dich reicht. Gerechnet in heutiger Kaufkraft, damit die Zahl am Ende etwas aussagt.",
    short: "Ab wann dein Geld für dich reicht, in heutiger Kaufkraft.",
    considers: [
      { title: "Inflation", text: "Dein Wunscheinkommen soll auch in 30 Jahren noch reichen. Deshalb zählt nur die Rendite nach Abzug der Inflation." },
      { title: "Steuern auf die Entnahme", text: "Wer entnimmt, verkauft Anteile und versteuert den Gewinn darin. Der Rechner nimmt an, dass 60 % jeder Entnahme Gewinn sind." },
      { title: "Entnahme pro Jahr", text: "Welchen Anteil des Vermögens du im Jahr verbrauchst. 3 bis 4 % gelten als vorsichtig genug, damit das Geld jahrzehntelang reicht." },
      { title: "Aufbrauchen oder erhalten", text: "Soll das Vermögen für immer reichen oder bis zum 100. Geburtstag auf null sinken? Im zweiten Fall brauchst du weniger." },
    ],
    formula: [
      "Nötiges Vermögen: Jahresbedarf vor Steuern, geteilt durch die Entnahme pro Jahr. Bei 3,5 % ist das etwa das 29-Fache.",
      "Weg dorthin: Vermögen und Sparrate wachsen jeden Monat mit der Rendite nach Inflation, bis das Ziel erreicht ist.",
    ],
    example: (of, v, view) => [
      `Du möchtest ${v("fireMonthlyNet")} € im Monat zum Leben, nach Steuern und in heutiger Kaufkraft.`,
      `Bei einer Entnahme von ${v("fireSwr")} % im Jahr brauchst du dafür ein Vermögen von ${of("Dafür nötiges Vermögen")}. Die Steuern auf die Entnahme sind darin schon enthalten.`,
      `Du hast heute ${v("fireCapital")} € und sparst ${v("fireSavingsRate")} € im Monat. Bei ${v("fireReturn")} % Rendite und ${v("fireInflation")} % Inflation ist es ${view.verdict} so weit, ${view.detail}.`,
    ],
    sources: fundTax,
    questions: [
      { id: "was-heisst-fire", q: "Was heißt FIRE?", a: ["Die Abkürzung steht für „Financial Independence, Retire Early“, also finanziell unabhängig sein und früher aufhören können. Gemeint ist ein Vermögen, von dessen Entnahme du leben kannst."] },
      { id: "zaehlt-die-rente", q: "Zählt die gesetzliche Rente mit?", a: ["Nein, der Rechner betrachtet nur dein eigenes Vermögen. Zieh eine erwartete Rente vom gewünschten Einkommen ab, wenn du sie einrechnen willst."] },
      { id: "wie-sicher-ist-das", q: "Wie sicher ist das Ergebnis?", a: ["Es ist eine Schätzung mit gleichbleibender Rendite. Echte Märkte schwanken, und schlechte Jahre direkt nach dem Aufhören wiegen besonders schwer. Rechne deshalb auch einmal mit 4 oder 5 % Rendite."] },
    ],
    related: ["entnahmeplan", "zinseszins"],
  },
  {
    id: "zinseszins",
    name: "Zinseszins",
    title: "Zinseszinsrechner mit Sparrate, Steuern und Inflation",
    description: "Was wird aus deinem Sparplan? Der Zinseszinsrechner berücksichtigt steigende Sparraten, Fondskosten, Steuern und Inflation. Kostenlos und ohne Anmeldung.",
    heading: "Was wird aus deinem Sparplan?",
    lead: "Regelmäßig sparen, Erträge liegen lassen, warten. Der Rechner zeigt, was nach Kosten, Steuern und Inflation davon übrig bleibt.",
    short: "Was regelmäßiges Sparen über die Jahre bringt.",
    considers: [
      { title: "Fondskosten", text: "Die laufenden Kosten gehen jedes Jahr von der Rendite ab. Bei ETFs sind 0,1 bis 0,3 % üblich." },
      { title: "Steuern", text: "Bleiben Erträge im Fonds, wird am Ende versteuert, bei Auszahlung jedes Jahr. Vorabpauschale und Freibetrag sind hier zur Vereinfachung weggelassen." },
      { title: "Steigende Sparrate", text: "Mit dem Gehalt darf auch die Sparrate wachsen. Voreingestellt sind 2 % im Jahr." },
      { title: "Kaufkraft", text: "Neben dem Betrag auf dem Konto steht, was er in heutigem Geld wert wäre." },
    ],
    formula: [
      "Jeden Monat wächst das Vermögen um die Rendite nach Kosten, umgerechnet auf einen Monat. Danach kommt die Sparrate dazu.",
      "Am Ende geht die Steuer auf den Gewinn ab. Bei Aktien-ETFs bleiben 30 % davon steuerfrei.",
    ],
    example: (of, v, view) => [
      `Du startest mit ${v("zinInitial")} € und sparst ${v("zinSavings")} € im Monat, jedes Jahr ${v("zinStepUp")} % mehr. Der ETF bringt ${v("zinReturn")} % im Jahr und kostet ${v("zinTer")} %.`,
      `In ${v("zinYears")} Jahren zahlst du ${of("Einzahlungen")} ein. Nach ${of("Steuern")} Steuern bleiben ${of("Erträge")} Ertrag.`,
      `Ergebnis: ${view.verdict}. ${view.detail}, wenn die Preise um ${v("zinInflation")} % im Jahr steigen.`,
    ],
    sources: fundTax,
    questions: [
      { id: "welche-rendite", q: "Welche Rendite ist realistisch?", a: ["Breit gestreute Aktien-ETFs brachten langfristig etwa 5 bis 7 % im Jahr, mit starken Schwankungen. Für Tagesgeld trägst du den Zins deiner Bank ein und schaltest die Teilfreistellung aus."] },
      { id: "was-ist-zinseszins", q: "Was ist der Zinseszins?", a: ["Zinsen auf Zinsen. Erträge, die du nicht ausgibst, bringen im nächsten Jahr selbst Erträge. Deshalb wächst das Vermögen am Ende schneller als am Anfang, obwohl du gleich viel sparst."] },
      { id: "thesaurierend-oder-ausschuettend", q: "Was heißt thesaurierend?", a: ["Der Fonds behält seine Erträge und legt sie wieder an. Ausschüttende Fonds zahlen sie dir aus. Im Rechner kannst du beides wählen, der Unterschied liegt vor allem im Zeitpunkt der Steuer."] },
    ],
    related: ["finanziell-frei", "entnahmeplan"],
  },
  {
    id: "entnahmeplan",
    name: "Entnahmeplan",
    title: "Entnahmeplan-Rechner: Wie lange reicht mein Geld?",
    description: "Wie lange hält dein Vermögen bei monatlicher Entnahme? Der Rechner berücksichtigt Rendite, Inflation und Steuern. Kostenlos, ohne Anmeldung, im Browser.",
    heading: "Wie lange reicht dein Geld?",
    lead: "Du entnimmst jeden Monat einen festen Betrag. Der Rechner zeigt, in welchem Jahr das Vermögen aufgebraucht ist oder was am Ende bleibt.",
    short: "Wie lange dein Vermögen hält, wenn du jeden Monat etwas entnimmst.",
    considers: [
      { title: "Steigende Preise", text: "Auf Wunsch wächst die Entnahme jedes Jahr mit der Inflation, damit du dir immer gleich viel leisten kannst." },
      { title: "Steuern", text: "Vereinfacht gelten 60 % jeder Entnahme als Gewinn. Bei Aktien-ETFs bleiben davon 30 % steuerfrei." },
      { title: "Fondskosten", text: "Sie mindern die Rendite, auch in der Entnahmephase." },
    ],
    formula: ["Jedes Jahr wächst das restliche Vermögen um die Rendite nach Kosten. Danach gehen zwölf Entnahmen und die Steuer darauf ab.", "Im nächsten Jahr steigt die Entnahme um die Inflation, falls du das eingeschaltet hast."],
    example: (of, v, view) => [
      `Du hast ${v("entInitial")} € und entnimmst ${v("entMonthly")} € im Monat. Der Betrag steigt jedes Jahr um ${v("entInflation")} %, damit du dir gleich viel leisten kannst. Das Geld bringt ${v("entReturn")} % im Jahr.`,
      `Insgesamt entnimmst du ${of("Insgesamt entnommen")} und zahlst ${of("Steuern")} Steuern.`,
      `Ergebnis: ${view.lead} ${view.verdict}. Am Ende übrig: ${of("Am Ende übrig")}.`,
    ],
    sources: fundTax,
    questions: [
      { id: "wie-viel-entnehmen", q: "Wie viel kann ich gefahrlos entnehmen?", a: ["Sicher weiß das niemand. 3 bis 4 % des Vermögens im Jahr gelten als vorsichtig genug, damit es jahrzehntelang reicht. Bei 300.000 € wären das 750 bis 1.000 € im Monat, vor Steuern."] },
      { id: "schlechte-jahre-am-anfang", q: "Was ist mit schlechten Börsenjahren?", a: ["Der Rechner nimmt jedes Jahr dieselbe Rendite an. In Wirklichkeit schaden Verluste am Anfang der Entnahme mehr als später. Plane einen Puffer ein, zum Beispiel mit einer niedrigeren Rendite."] },
    ],
    related: ["finanziell-frei", "zinseszins"],
  },
];

export const calculatorPath = (id: string): string => `/rechner/${id}/`;
export const DISCLAIMER = "Modellrechnung mit gleichbleibender Rendite. Echte Märkte schwanken. Das ist keine Anlage-, Steuer- oder Rechtsberatung.";

/** Das durchgerechnete Beispiel mit den Vorgaben. Fehlt eine Zahl, bricht das Bauen ab, statt eine Lücke zu zeigen. */
export function exampleText(page: CalculatorPage, defaults: Values, view: View): string[] {
  const lines = view.sections.flatMap((s) => s.columns?.flatMap((c) => c.lines) ?? []);
  const of = (label: string): string => {
    const found = [...view.tiles, ...lines].find((l) => l.label === label);
    if (!found) throw new Error(`Rechner „${page.name}“: Im Ergebnis fehlt „${label}“. Passe das Beispiel in src/content/rechner.ts an.`);
    return found.value;
  };
  return page.example(of, (key) => String(defaults[key]).replace(/,00$/, ""), view);
}
