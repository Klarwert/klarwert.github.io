/**
 * Gerüst der Rechner. Jeder Rechner beschreibt seine Felder und rechnet mit dem Kern der App. Daraus entsteht eine
 * Ansicht, die beim Bauen und im Browser gleich gezeichnet wird. Beschriftungen und Vorgaben stammen aus der App.
 */
import { common } from "@app/locales/de/rechner.json";

export type Values = Record<string, string | boolean>;

export interface Field {
  key: string;
  label: string;
  /** Erklärung hinter dem „i“ */
  info?: string;
  /** Text in einem Feld mit Einheit, Auswahl aus einer Liste, zwei Knöpfe oder Schalter */
  kind: "text" | "select" | "choice" | "switch";
  unit?: string;
  options?: { value: string; label: string }[];
  /** Steht unter „Weitere Annahmen“ */
  more?: boolean;
  /** Halbe Breite */
  half?: boolean;
  /** Nur zeigen, wenn es zu den anderen Angaben passt */
  when?: (v: Values) => boolean;
}

export interface Tile { label: string; value: string; note?: string; tone?: "good" | "bad" }
export interface Line { label: string; value: string; strong?: boolean }
export interface Series { name: string; color: string; values: number[] }

export interface Section {
  title: string;
  text?: string;
  /** Erste Spalte links, alle anderen rechtsbündig. `tone` färbt nach Vorzeichen. */
  table?: { head: string[]; rows: string[][]; tone?: boolean };
  columns?: { name: string; lines: Line[] }[];
  /** Zugeklappt, weil lang */
  closed?: boolean;
}

export interface View {
  lead: string;
  verdict: string;
  detail?: string;
  notes?: string[];
  chart: { title: string; text?: string; labels: string[]; series: Series[] };
  tiles: Tile[];
  sections: Section[];
}

export interface Calculator {
  fields: Field[];
  defaults: Values;
  /** Null, solange Angaben fehlen */
  compute: (v: Values) => View | null;
  /** Hinweis, solange Angaben fehlen */
  incomplete?: string;
  /** Vorgaben, die sich mit einer Auswahl ändern, z. B. Haus statt Wohnung */
  follow?: (key: string, value: string | boolean) => Values;
}

export const euro = (key: string, label: string, info?: string, extra: Partial<Field> = {}): Field => ({ key, label, info, kind: "text", unit: "€", ...extra });
export const number = (key: string, label: string, info?: string, extra: Partial<Field> = {}): Field => ({ key, label, info, kind: "text", unit: "%", half: true, ...extra });
export const toggle = (key: string, label: string, info?: string, extra: Partial<Field> = {}): Field => ({ key, label, info, kind: "switch", ...extra });
export const years = { unit: common.years };
export const more = { more: true };

/** Setzt Werte in einen Text der App ein: „Nach {{count}} Jahren“ */
export const fill = (text: string, values: Record<string, string | number>): string => text.replace(/\{\{(\w+)\}\}/g, (_, key: string) => String(values[key]));

export const text = (v: Values, key: string): string => String(v[key]);
export const THIS_YEAR = new Date().getFullYear();
