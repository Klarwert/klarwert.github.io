export const HERO = {
  title: "Sieh, was dein Geld macht.",
  lead: "Konten, Ausgaben und Depot an einem Ort. Verschlüsselt auf deinem eigenen Rechner.",
};

export type SceneName = "fluss" | "depot" | "dividenden" | "wohnen";

export interface HeroLine {
  text: string;
  amount: string;
  tag: string;
  scene: SceneName;
  /** Nur im Geldfluss: Zweig, der sich aufhellt, und der Betrag, der dazukommt */
  branch?: string;
  cents?: number;
}

/** Der laufende Text. Jede Zeile steuert das Bild daneben. Alle Zahlen sind erfunden. */
export const LINES: HeroLine[] = [
  { text: "Rewe Sagt Danke", amount: "42,17 €", tag: "Lebensmittel", scene: "fluss", branch: "lebensmittel", cents: 4217 },
  { text: "ETF-Sparplan", amount: "250,00 €", tag: "Depot", scene: "depot" },
  { text: "Deutsche Bahn", amount: "89,90 €", tag: "Mobilität", scene: "fluss", branch: "mobilitaet", cents: 8990 },
  { text: "Dividende", amount: "18,40 €", tag: "Dividenden", scene: "dividenden" },
  { text: "Kaltmiete", amount: "1.200,00 €", tag: "Mieten oder kaufen?", scene: "wohnen" },
];

/** Ausgaben eines Monats, in Cent */
export const BRANCHES = [
  { key: "wohnen", label: "Wohnen", cents: 129_640 },
  { key: "lebensmittel", label: "Lebensmittel", cents: 41_238 },
  { key: "mobilitaet", label: "Mobilität", cents: 20_915 },
  { key: "freizeit", label: "Freizeit", cents: 14_643 },
  { key: "vertraege", label: "Verträge", cents: 12_398 },
  { key: "depot", label: "Depot", cents: 65_000 },
  { key: "uebrig", label: "Übrig", cents: 106_166 },
];
