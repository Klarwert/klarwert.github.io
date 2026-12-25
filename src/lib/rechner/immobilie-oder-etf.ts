/** Vorbild: RentalTab.tsx der App */
import { euroText, numberText, toCents, toNumber, toShare, toYears } from "@app/features/rechner/useInputs";
import { formatDecimal, formatEurCompact, formatPercent } from "@app/lib/money";
import { compareRental, tippingPoint, type RentalInput } from "@app/lib/rechner/immobilie";
import { defaultDepreciation, type Depreciation } from "@app/lib/rechner/immobilieWerte";
import { rental as m } from "@app/locales/de/rechner.json";
import { euro, fill, more, number, text, years, type Calculator, type Values } from "./gemeinsam";
import { amount, growthFields, p, propertyView, repaymentField, sharedDefaults, sharedFields, sharedInput, stateField, wealthTitle } from "./immobilie";

const DEPRECIATIONS: Depreciation[] = ["linear2", "linear2.5", "linear3", "degressive5"];
const depreciationNames = m.depreciations as Record<string, string>;

export const toInput = (v: Values): RentalInput => ({
  ...sharedInput(v),
  priceCents: toCents(text(v, "rentalPrice")),
  equityCents: toCents(text(v, "rentalEquity")),
  rentCents: toCents(text(v, "rentalRent")),
  rate: toShare(text(v, "rentalRate"), 0, 20),
  years: toYears(text(v, "rentalYears")),
  incomeTax: toShare(text(v, "rentalTax"), 0, 60),
  vacancy: toShare(text(v, "rentalVacancy"), 0, 100),
  adminCents: toCents(text(v, "rentalAdmin")),
  maintenanceCents: toCents(text(v, "rentalMaintenance")),
  buildingShare: toShare(text(v, "rentalBuilding"), 0, 100),
  depreciation: DEPRECIATIONS.find((d) => d === v.rentalDepreciation) ?? defaultDepreciation(toNumber(text(v, "rentalBuilt"), 0, 3000)),
});

const names = { property: m.property, investment: "ETF" };

export default {
  defaults: {
    ...sharedDefaults,
    rentalPrice: euroText(250_000), rentalEquity: euroText(60_000), rentalRent: euroText(900), rentalBuilt: "1990", rentalRate: numberText(4.2), rentalTax: "42", rentalYears: "15",
    rentalVacancy: "2", rentalAdmin: euroText(440), rentalMaintenance: euroText(1_300), rentalBuilding: "75", rentalDepreciation: "auto", real: false,
  },
  incomplete: p.incomplete,
  fields: [
    euro("rentalPrice", p.price),
    stateField,
    euro("rentalEquity", p.equity, p.equityInfo),
    euro("rentalRent", m.rent, m.rentInfo),
    number("rentalRate", p.rate, p.rateInfo),
    number("rentalTax", m.tax, m.taxInfo),
    number("rentalBuilt", m.built, m.builtInfo, { unit: "" }),
    number("rentalYears", m.years, m.yearsInfo, years),
    ...growthFields,
    number("rentalVacancy", m.vacancy, m.vacancyInfo, more),
    number("rentalBuilding", m.building, m.buildingInfo, more),
    euro("rentalAdmin", m.admin, m.adminInfo, { ...more, half: true }),
    euro("rentalMaintenance", m.maintenance, m.maintenanceInfo, { ...more, half: true }),
    { key: "rentalDepreciation", label: m.depreciation, info: m.depreciationInfo, kind: "select", more: true, options: [{ value: "auto", label: m.depreciationAuto }, ...DEPRECIATIONS.map((d) => ({ value: d, label: depreciationNames[d.replace(".", "_")] }))] },
    { ...repaymentField, more: true },
    ...sharedFields,
  ],
  compute(v) {
    const input = toInput(v);
    if (input.priceCents <= 0 || input.rentCents <= 0) return null;
    const result = compareRental(input);
    const last = result.rows[result.rows.length - 1];
    const first = result.rows[0];
    const paid = first.rent - first.costs - first.tax - first.cashflow;
    const sideCosts = input.priceCents * input.sideCosts;
    const sellingCosts = last.propertyValue * input.sellingCosts;
    const surplus = last.property - (last.propertyValue - sellingCosts - last.balance - last.speculationTax);
    const even = (key: keyof RentalInput, low: number, high: number) => tippingPoint(compareRental, input, key, low, high);
    const plus = first.cashflow >= 0;
    return propertyView(v, input, {
      names,
      subjects: { property: m.theProperty, investment: m.theEtf },
      start: result.start,
      rows: result.rows,
      breakEvenYear: result.breakEvenYear,
      tipping: [
        { label: m.rent, current: input.rentCents, even: even("rentCents", input.rentCents / 10, input.rentCents * 10), unit: "euro" },
        { label: p.price, current: input.priceCents, even: even("priceCents", input.priceCents / 5, input.priceCents * 5), unit: "euro" },
        { label: p.priceGrowth, current: input.priceGrowth, even: even("priceGrowth", -0.05, 0.12), unit: "percent" },
        { label: p.return, current: input.annualReturn, even: even("annualReturn", -0.02, 0.2), unit: "percent" },
      ],
      scenario: (growth, offset) => compareRental({ ...input, priceGrowth: input.priceGrowth + growth, annualReturn: input.annualReturn + offset }).advantage,
      notes: [
        input.equityCents < sideCosts && fill(p.noteSideCosts, { amount: formatEurCompact(sideCosts) }),
        last.speculationTax > 0 && fill(m.noteSpeculation, { amount: formatEurCompact(last.speculationTax) }),
        result.loan > 0 && input.years < input.fixedYears && p.notePenalty,
      ],
      tiles: [
        { label: plus ? m.cashflowPlus : m.cashflowMinus, value: formatEurCompact(Math.abs(first.cashflow) / 12), note: m.cashflowNote, tone: plus ? "good" : "bad" },
        { label: m.netYield, value: formatPercent(result.netYield), note: fill(m.grossYield, { value: formatPercent(result.grossYield), factor: formatDecimal(result.priceToRent) }) },
        { label: m.equityReturn, value: result.equityReturn === null ? "–" : formatPercent(result.equityReturn), note: fill(p.sideCostsNote, { amount: formatEurCompact(sideCosts) }) },
      ],
      sections: [
        {
          title: m.yearTitle,
          text: m.leverage,
          columns: [
            { name: m.cashColumn, lines: [amount(m.rentYear, first.rent), amount(m.costs, -first.costs), amount(m.interest, -first.interest), amount(m.repaid, first.interest - paid), amount(first.tax < 0 ? m.taxBack : m.taxDue, -first.tax), amount(plus ? m.left : m.topUp, first.cashflow, true)] },
            { name: m.taxColumn, lines: [amount(m.rentYear, first.rent), amount(m.costs, -first.costs), amount(m.interest, -first.interest), amount(m.depreciation, -first.depreciation), amount(m.taxable, first.rent - first.costs - first.interest - first.depreciation, true)] },
          ],
        },
        {
          title: wealthTitle(last.year),
          columns: [
            { name: names.property, lines: [amount(p.value, last.propertyValue), amount(p.balance, -last.balance), amount(p.selling, -sellingCosts), ...(last.speculationTax > 0 ? [amount(m.speculationTax, -last.speculationTax)] : []), ...(surplus > 1 ? [amount(p.depotNet, surplus)] : []), amount(p.net, last.property, true)] },
            { name: names.investment, lines: [amount(m.etfPaidIn, result.paidIn), amount(m.etfGain, last.investment - result.paidIn), amount(p.net, last.investment, true)] },
          ],
        },
        {
          title: p.yearByYear,
          closed: true,
          table: { head: [p.year, m.rentYear, m.costs, m.interest, m.taxDue, m.left, p.balance, names.property, names.investment], rows: result.rows.map((r) => [String(r.year), ...[r.rent, r.costs, r.interest, r.tax, r.cashflow, r.balance, r.property, r.investment].map(formatEurCompact)]) },
        },
      ],
    });
  },
} satisfies Calculator;
