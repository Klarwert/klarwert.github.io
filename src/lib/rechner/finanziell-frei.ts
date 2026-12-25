/** Vorbild: FireTab.tsx der App */
import { euroText, numberText, toCents, toNumber } from "@app/features/rechner/useInputs";
import { formatEurCompact } from "@app/lib/money";
import { calculateFire, type FireInput } from "@app/lib/rechner/fire";
import { common as c, fire as f, property as p } from "@app/locales/de/rechner.json";
import { euro, fill, more, number, text, toggle, years, type Calculator, type Values } from "./gemeinsam";
import { taxInfo, taxText } from "./immobilie";

export const toInput = (v: Values): FireInput => ({
  mode: v.fireMode === "how_much" ? "how_much" : "when_free",
  monthlyNetIncomeCents: toCents(text(v, "fireMonthlyNet")),
  expectedReturnPercent: toNumber(text(v, "fireReturn"), -20, 50),
  inflationPercent: toNumber(text(v, "fireInflation"), -10, 50),
  swrPercent: toNumber(text(v, "fireSwr"), 0, 100),
  taxRatePercent: toNumber(text(v, "fireTax"), 0, 60),
  teilfreistellung: Boolean(v.fireTeilfreistellung),
  currentCapitalCents: toCents(text(v, "fireCapital")),
  monthlySavingsRateCents: toCents(text(v, "fireSavingsRate")),
  targetAge: Math.round(toNumber(text(v, "fireTargetAge"), 1, 120)),
  capitalDepletion: Boolean(v.fireCapitalDepletion),
  currentAge: Math.round(toNumber(text(v, "age"), 1, 110)),
});

const free = (v: Values) => v.fireMode !== "how_much";

export default {
  defaults: {
    fireMode: "when_free", fireMonthlyNet: euroText(2_500), fireReturn: "6", fireInflation: "2", fireSwr: numberText(3.5), fireTax: taxText, fireTeilfreistellung: true, fireCapital: euroText(50_000),
    fireSavingsRate: euroText(800), fireTargetAge: "60", fireCapitalDepletion: false, age: "35",
  },
  fields: [
    { key: "fireMode", label: f.mode, kind: "choice", options: [{ value: "when_free", label: f.modes.when_free }, { value: "how_much", label: f.modes.how_much }] },
    euro("fireMonthlyNet", f.monthlyNet, f.monthlyNetTooltip),
    euro("fireCapital", f.capital),
    euro("fireSavingsRate", f.savingsRate, undefined, { when: free }),
    number("fireTargetAge", f.targetAge, undefined, { ...years, half: false, when: (v) => !free(v) }),
    number("age", "Dein Alter heute", undefined, { ...years, half: false }),
    number("fireReturn", f.return, f.returnTooltip, more),
    number("fireInflation", f.inflation, undefined, more),
    number("fireSwr", f.swr, f.swrTooltip, more),
    number("fireTax", f.tax, taxInfo, more),
    toggle("fireTeilfreistellung", f.teilfreistellung, f.teilfreistellungTooltip, more),
    toggle("fireCapitalDepletion", f.capitalDepletion, f.capitalDepletionTooltip, more),
  ],
  compute(v) {
    const result = calculateFire(toInput(v));
    const points = result.yearlyPoints;
    const never = result.yearsToFire >= 100;
    const when = fill(f.result.inYears, { count: result.yearsToFire, age: result.fireAge });
    const rate = formatEurCompact(result.monthlySavingsRateCents);
    return {
      lead: free(v) ? f.result.targetYearAge : f.result.requiredSavingsRate,
      verdict: free(v) ? (never ? "Mit dieser Sparrate nicht" : String(result.fireYear)) : `${rate} ${c.perMonth}`,
      detail: free(v) ? (never ? "Erhöhe die Sparrate oder senke das gewünschte Einkommen." : when) : `${f.result.targetYearAge}: ${result.fireYear}, ${when}`,
      chart: { title: c.capitalCurve, text: "In heutiger Kaufkraft.", labels: points.map((y) => String(y.year)), series: [{ name: c.capital, color: "var(--c1)", values: points.map((y) => y.totalCents) }, { name: c.contributions, color: "var(--soft)", values: points.map((y) => y.contributionsCents) }] },
      tiles: [
        { label: f.result.requiredCapital, value: formatEurCompact(result.requiredCapitalCents) },
        { label: f.result.requiredSavingsRate, value: rate, note: c.perMonth },
        { label: "Schon geschafft", value: `${result.progressPercent} %`, note: "vom nötigen Vermögen" },
      ],
      sections: [{ title: p.yearByYear, closed: true, table: { head: [p.year, "Alter", c.contributions, c.growth, c.capital], rows: points.map((y) => [String(y.year), String(y.age), ...[y.contributionsCents, y.growthCents, y.totalCents].map(formatEurCompact)]) } }],
    };
  },
} satisfies Calculator;
