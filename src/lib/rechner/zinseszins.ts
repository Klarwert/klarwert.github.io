/** Vorbild: ZinseszinsTab.tsx der App */
import { euroText, numberText, toCents, toNumber, toYears } from "@app/features/rechner/useInputs";
import { formatEurCompact } from "@app/lib/money";
import { calculateZinseszins, type ZinseszinsInput } from "@app/lib/rechner/zinseszins";
import { common as c, fire as f, property as p, zins as z } from "@app/locales/de/rechner.json";
import { euro, fill, more, number, text, toggle, years, type Calculator, type Values } from "./gemeinsam";
import { taxInfo, taxText } from "./immobilie";

export const toInput = (v: Values): ZinseszinsInput => ({
  initialCapitalCents: toCents(text(v, "zinInitial")),
  monthlySavingsRateCents: toCents(text(v, "zinSavings")),
  annualSavingsIncreasePercent: toNumber(text(v, "zinStepUp"), -20, 100),
  interestRatePercent: toNumber(text(v, "zinReturn"), -20, 50),
  years: toYears(text(v, "zinYears")),
  inflationPercent: toNumber(text(v, "zinInflation"), -10, 50),
  terPercent: toNumber(text(v, "zinTer"), 0, 10),
  taxActive: Boolean(v.zinTaxActive),
  taxRatePercent: toNumber(text(v, "zinTaxRate"), 0, 60) * (v.zinTeilfreistellung ? 0.7 : 1),
  payoutType: v.zinPayout === "ausschüttend" ? "ausschüttend" : "thesaurierend",
});

const taxed = { ...more, when: (v: Values) => Boolean(v.zinTaxActive) };

export default {
  defaults: {
    zinInitial: euroText(10_000), zinSavings: euroText(300), zinStepUp: "2", zinReturn: "6", zinYears: "20", zinInflation: "2", zinTer: numberText(0.2),
    zinTaxActive: true, zinTaxRate: taxText, zinTeilfreistellung: true, zinPayout: "thesaurierend",
  },
  fields: [
    euro("zinInitial", z.initial),
    euro("zinSavings", z.savings),
    number("zinReturn", z.return, f.returnTooltip),
    number("zinYears", z.years, undefined, years),
    number("zinStepUp", z.stepUp, z.stepUpTooltip, more),
    number("zinInflation", z.inflation, undefined, more),
    number("zinTer", z.ter, z.terTooltip, more),
    number("zinTaxRate", z.taxRate, taxInfo, taxed),
    { key: "zinPayout", label: z.payout, kind: "select", more: true, options: [{ value: "thesaurierend", label: z.payoutThes }, { value: "ausschüttend", label: z.payoutAus }] },
    toggle("zinTaxActive", z.taxActive, z.taxActiveTooltip, more),
    toggle("zinTeilfreistellung", f.teilfreistellung, f.teilfreistellungTooltip, taxed),
  ],
  compute(v) {
    const input = toInput(v);
    const result = calculateZinseszins(input);
    const points = result.yearlyPoints;
    return {
      lead: input.years === 1 ? p.verdictLead_one : fill(p.verdictLead_other, { count: input.years }),
      verdict: formatEurCompact(result.endCapitalNominalCents),
      detail: fill(z.result.endCapitalReal, { amount: formatEurCompact(result.endCapitalRealCents) }),
      chart: { title: c.capitalCurve, labels: points.map((y) => String(y.year)), series: [{ name: c.capital, color: "var(--c1)", values: points.map((y) => y.totalNominalCents) }, { name: c.contributions, color: "var(--soft)", values: points.map((y) => y.contributionsCents) }] },
      tiles: [
        { label: c.contributions, value: formatEurCompact(result.totalContributionsCents) },
        { label: c.earnings, value: formatEurCompact(result.totalEarningsCents), tone: "good" },
        { label: z.result.taxes, value: formatEurCompact(result.totalTaxesCents) },
      ],
      sections: [{ title: p.yearByYear, closed: true, table: { head: [p.year, c.contributions, c.earnings, c.capital, "In heutiger Kaufkraft"], rows: points.map((y) => [String(y.year), ...[y.contributionsCents, y.earningsCents, y.totalNominalCents, y.totalRealCents].map(formatEurCompact)]) } }],
    };
  },
} satisfies Calculator;
