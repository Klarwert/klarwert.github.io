/** Was „Mieten oder kaufen“ und „Immobilie oder ETF“ gemeinsam haben. Vorbild: propertyInputs.tsx und PropertyResult.tsx der App. */
import { euroText, numberText, toCents, toShare, toYears } from "@app/features/rechner/useInputs";
import { formatAxisAmount, formatEurCompact, formatPercent } from "@app/lib/money";
import type { ComparisonYear, InvestmentAssumptions, LoanTerms } from "@app/lib/rechner/immobilie";
import { FALLBACK_TRANSFER_TAX, STATES, TRANSFER_TAX, type GermanState } from "@app/lib/rechner/immobilieWerte";
import { getEffectiveCapitalTaxRate } from "@app/lib/rechner/tax";
import { common, fire, property as p } from "@app/locales/de/rechner.json";
import { euro, fill, more, number, text, THIS_YEAR, years, type Field, type Section, type Values, type View } from "./gemeinsam";

export { p };
export const taxText = numberText(getEffectiveCapitalTaxRate(false, 9));
export const taxInfo = fire.taxTooltip.replace(/ Kommt aus.*$/, "");

export const sharedDefaults: Values = {
  propState: "", propAgent: numberText(3.57), propNotary: "2", propRepayment: "2", propFixedYears: "10", propFollowUpRate: numberText(4.5), propSpecial: euroText(0),
  propRentGrowth: "2", propCostGrowth: "2", propPriceGrowth: "2", propSelling: numberText(3.57), propReturn: "6", propTer: numberText(0.2), propCapitalTax: taxText, propAllowance: euroText(1_000), propInflation: "2",
};

const isState = (value: string): value is GermanState => value in TRANSFER_TAX;

export const sharedInput = (v: Values): InvestmentAssumptions & Omit<LoanTerms, "rate"> & { sideCosts: number; rentGrowth: number; costGrowth: number; priceGrowth: number; sellingCosts: number } => {
  const state = text(v, "propState");
  return {
    sideCosts: (isState(state) ? TRANSFER_TAX[state] : FALLBACK_TRANSFER_TAX) + toShare(text(v, "propNotary"), 0) + toShare(text(v, "propAgent"), 0),
    repayment: toShare(text(v, "propRepayment"), 0),
    fixedYears: toYears(text(v, "propFixedYears"), 40),
    followUpRate: toShare(text(v, "propFollowUpRate"), 0, 20),
    specialCents: toCents(text(v, "propSpecial")),
    rentGrowth: toShare(text(v, "propRentGrowth"), -10, 20),
    costGrowth: toShare(text(v, "propCostGrowth"), -10, 20),
    priceGrowth: toShare(text(v, "propPriceGrowth"), -10, 20),
    sellingCosts: toShare(text(v, "propSelling"), 0, 20),
    annualReturn: toShare(text(v, "propReturn"), -10, 30),
    ter: toShare(text(v, "propTer"), 0, 5),
    capitalTax: toShare(text(v, "propCapitalTax"), 0, 60),
    allowanceCents: toCents(text(v, "propAllowance")),
  };
};

const states = p.states as Record<GermanState, string>;
export const stateField: Field = {
  key: "propState", label: p.state, info: p.stateInfo, kind: "select",
  options: [{ value: "", label: `Durchschnitt (${formatPercent(FALLBACK_TRANSFER_TAX)})` }, ...STATES.map((s) => ({ value: s, label: `${states[s]} (${formatPercent(TRANSFER_TAX[s])})` })).sort((a, b) => a.label.localeCompare(b.label, "de"))],
};
export const growthFields: Field[] = [number("propPriceGrowth", p.priceGrowth, p.priceGrowthInfo), number("propReturn", p.return, p.returnInfo)];
export const repaymentField = number("propRepayment", p.repayment, p.repaymentInfo);
export const sharedFields: Field[] = [
  number("propAgent", p.agent, p.agentInfo),
  number("propNotary", p.notary),
  number("propFixedYears", p.fixedYears, undefined, years),
  number("propFollowUpRate", p.followUpRate, p.followUpInfo),
  euro("propSpecial", p.special, undefined, { half: true }),
  number("propRentGrowth", p.rentGrowth),
  number("propCostGrowth", p.costGrowth),
  number("propSelling", p.selling, p.sellingInfo),
  number("propTer", p.ter),
  number("propCapitalTax", p.capitalTax, taxInfo),
  euro("propAllowance", p.allowance, p.allowanceInfo, { half: true }),
  number("propInflation", p.inflation, p.inflationInfo),
  { key: "real", label: p.real, info: p.realInfo, kind: "switch" },
].map((f) => ({ ...f, ...more }) as Field);

export interface Tipping { label: string; current: number; even: number | null; unit: "euro" | "percent" }

interface Parts {
  names: { property: string; investment: string };
  subjects?: { property: string; investment: string };
  start: { property: number; investment: number };
  rows: ComparisonYear[];
  breakEvenYear: number | null;
  tipping: Tipping[];
  scenario: (growth: number, offset: number) => number;
  notes: (string | false)[];
  tiles: View["tiles"];
  sections: Section[];
}

/** Eine Schätzung über Jahrzehnte ist nie auf den Euro genau, also auch nicht so anzeigen. */
export const roundForReading = (cents: number): number => {
  const step = cents >= 1_000_000 ? 100_000 : 10_000;
  return Math.round(cents / step) * step;
};
const OFFSETS = [-0.01, 0, 0.01];

export function propertyView(v: Values, input: { priceGrowth: number; annualReturn: number }, r: Parts): View {
  const inflation = toShare(text(v, "propInflation"), -5, 20);
  const money = (cents: number, year: number) => (v.real ? cents / (1 + inflation) ** year : cents);
  const last = r.rows[r.rows.length - 1];
  const advantage = money(last.property - last.investment, last.year);
  const subjects = r.subjects ?? r.names;
  const points = [{ year: 0, ...r.start }, ...r.rows];
  const format = (value: number, unit: Tipping["unit"]) => (unit === "euro" ? formatEurCompact(value) : formatPercent(value));
  const ahead = r.breakEvenYear === null ? p.neverAhead : r.breakEvenYear === 1 ? p.alwaysAhead : p.aheadFrom;
  return {
    lead: last.year === 1 ? p.verdictLead_one : fill(p.verdictLead_other, { count: last.year }),
    verdict: fill(p.verdict, { winner: advantage >= 0 ? subjects.property : subjects.investment, amount: formatEurCompact(roundForReading(Math.abs(advantage))) }),
    detail: fill(ahead, { name: subjects.property, year: r.breakEvenYear ?? 0 }),
    notes: r.notes.filter((n): n is string => Boolean(n)),
    chart: {
      title: p.chartTitle,
      text: p.chartDescription,
      labels: points.map((point) => String(THIS_YEAR + point.year)),
      series: [
        { name: r.names.property, color: "var(--c1)", values: points.map((point) => money(point.property, point.year)) },
        { name: r.names.investment, color: "var(--c2)", values: points.map((point) => money(point.investment, point.year)) },
      ],
    },
    tiles: r.tiles,
    sections: [
      { title: p.tippingTitle, text: p.tippingDescription, table: { head: [p.assumption, p.yours, p.even], rows: r.tipping.map((t) => [t.label, format(t.current, t.unit), t.even === null ? p.noEven : format(t.even, t.unit)]) } },
      {
        title: p.scenarioTitle,
        text: `${fill(p.scenarioDescription, { name: subjects.property })} ${p.scenarioInfo}`,
        table: {
          tone: true,
          head: [p.priceGrowth, ...OFFSETS.map((o) => fill(p.returnColumn, { value: formatPercent(input.annualReturn + o) }))],
          rows: OFFSETS.map((g) => [formatPercent(input.priceGrowth + g), ...OFFSETS.map((o) => { const value = money(r.scenario(g, o), last.year); return `${value > 0 ? "+" : ""}${formatAxisAmount(value)}`; })]),
        },
      },
      ...r.sections,
    ],
  };
}

export const amount = (label: string, cents: number, strong = false) => ({ label, value: formatEurCompact(cents), strong });
export const wealthTitle = (count: number): string => (count === 1 ? p.wealthTitle_one : fill(p.wealthTitle_other, { count }));
