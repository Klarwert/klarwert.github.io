/** Alle Rechner, nur zum Bauen der Seiten. Im Browser lädt jede Seite allein ihren eigenen. */
import type { Calculator } from "./gemeinsam";
const modules = import.meta.glob<{ default: Calculator }>(["./*.ts", "!./{alle,gemeinsam,zeichnen,immobilie,klein}.ts"], { eager: true });
export const calculators: Record<string, Calculator> = Object.fromEntries(Object.entries(modules).map(([path, m]) => [path.slice(2, -3), m.default]));
