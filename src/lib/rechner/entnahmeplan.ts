/** Vorbild: EntnahmeTab.tsx der App */
import { euroText, numberText, toCents, toNumber, toYears } from "@app/features/rechner/useInputs";
import { formatEurCompact } from "@app/lib/money";
import { calculateEntnahme, type EntnahmeInput } from "@app/lib/rechner/entnahme";
import { common as c, ent as e, fire as f, property as p, zins as z } from "@app/locales/de/rechner.json";
import { euro, fill, more, number, text, toggle, years, type Calculator, type Values } from "./gemeinsam";
import { taxInfo, taxText } from "./immobilie";

export const toInput = (v: Values): EntnahmeInput => ({
  initialCapitalCents: toCents(text(v, "entInitial")),
  monthlyWithdrawalCents: toCents(text(v, "entMonthly")),
  adjustForInflation: Boolean(v.entAdjustInf),
  horizonYears: toYears(text(v, "entHorizon")),
  interestRatePercent: toNumber(text(v, "entReturn"), -20, 50),
  inflationPercent: toNumber(text(v, "entInflation"), -10, 50),
  terPercent: toNumber(text(v, "entTer"), 0, 10),
  taxActive: Boolean(v.entTaxActive),
  taxRatePercent: toNumber(text(v, "entTaxRate"), 0, 60) * (v.entTeilfreistellung ? 0.7 : 1),
  userAge: Math.round(toNumber(text(v, "age"), 1, 110)),
});

const taxed = { ...more, when: (v: Values) => Boolean(v.entTaxActive) };

export default {
  defaults: { entInitial: euroText(300_000), entMonthly: euroText(1_200), entAdjustInf: true, entHorizon: "30", entReturn: "5", entInflation: "2", entTer: numberText(0.2), entTaxActive: true, entTaxRate: taxText, entTeilfreistellung: true, age: "35" },
  fields: [
    euro("entInitial", e.initial),
    euro("entMonthly", e.monthly),
    number("entReturn", e.return, f.returnTooltip),
    number("entHorizon", e.horizon, undefined, years),
    number("age", "Dein Alter zu Beginn", undefined, { ...years, half: false }),
    toggle("entAdjustInf", e.adjustInf, e.adjustInfTooltip),
    number("entInflation", e.inflation, undefined, more),
    number("entTer", e.ter, z.terTooltip, more),
    number("entTaxRate", e.taxRate, taxInfo, taxed),
    toggle("entTaxActive", e.taxActive, e.taxActiveTooltip, more),
    toggle("entTeilfreistellung", f.teilfreistellung, f.teilfreistellungTooltip, taxed),
  ],
  compute(v) {
    const input = toInput(v);
    const result = calculateEntnahme(input);
    const points = result.yearlyPoints;
    const empty = result.capitalDepletedInYear;
    return {
      lead: e.result.capitalUntil,
      verdict: empty ? String(empty) : e.result.endOfHorizon,
      detail: empty ? fill(e.result.ageAt, { age: result.capitalDepletedAtAge ?? "" }) : `Nach ${input.horizonYears} Jahren sind noch ${formatEurCompact(result.endBalanceCents)} da.`,
      chart: { title: c.capitalCurve, labels: points.map((y) => String(y.year)), series: [{ name: c.capital, color: "var(--c1)", values: points.map((y) => y.capitalRemainingCents) }] },
      tiles: [
        { label: e.result.residualCapital, value: formatEurCompact(result.endBalanceCents) },
        { label: e.result.totalWithdrawn, value: formatEurCompact(result.totalWithdrawalsCents) },
        { label: z.result.taxes, value: formatEurCompact(result.totalTaxesCents) },
      ],
      sections: [{ title: p.yearByYear, closed: true, table: { head: [p.year, "Alter", "Entnahme", z.result.taxes, c.capital], rows: points.map((y) => [String(y.year), String(y.age ?? ""), ...[y.yearlyWithdrawalCents, y.taxesPaidCents, y.capitalRemainingCents].map(formatEurCompact)]) } }],
    };
  },
} satisfies Calculator;
