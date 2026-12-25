/** Das Ergebnis von „Mieten oder kaufen“ in Kurzform für die Startseite */
import { formatEurCompact } from "@app/lib/money";
import { compareHome } from "@app/lib/rechner/immobilie";
import { fill, type Values } from "./gemeinsam";
import { p, roundForReading } from "./immobilie";
import calculator, { toInput } from "./mieten-oder-kaufen";

export function small(changes: Values) {
  const input = toInput({ ...calculator.defaults, ...changes });
  const { rows, advantage } = compareHome(input);
  const last = rows[rows.length - 1];
  const most = Math.max(last.property, last.investment, 1);
  const bar = (name: string, cents: number) => ({ name, amount: formatEurCompact(cents), share: Math.max(0, cents / most) });
  return {
    lead: fill(p.verdictLead_other, { count: last.year }),
    verdict: fill(p.verdict, { winner: advantage >= 0 ? "Kaufen" : "Mieten", amount: formatEurCompact(roundForReading(Math.abs(advantage))) }),
    bars: [bar("Kaufen", last.property), bar("Mieten und ETF", last.investment)],
  };
}
