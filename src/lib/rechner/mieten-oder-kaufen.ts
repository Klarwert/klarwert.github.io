/** Vorbild: HomeTab.tsx der App */
import { euroText, numberText, toCents, toShare, toYears } from "@app/features/rechner/useInputs";
import { formatDecimal, formatEurCompact } from "@app/lib/money";
import { compareHome, tippingPoint, type HomeInput } from "@app/lib/rechner/immobilie";
import { HOME_COSTS, type HomeKind } from "@app/lib/rechner/immobilieWerte";
import { home as h } from "@app/locales/de/rechner.json";
import { euro, fill, more, number, text, years, type Calculator, type Values } from "./gemeinsam";
import { amount, growthFields, p, propertyView, repaymentField, sharedDefaults, sharedFields, sharedInput, stateField, wealthTitle } from "./immobilie";

const costs = (kind: HomeKind): Values => ({ homeMaintenance: numberText(HOME_COSTS[kind].maintenance * 100), homeAdmin: euroText(HOME_COSTS[kind].adminMonthlyCents / 100) });

export const toInput = (v: Values): HomeInput => ({
  ...sharedInput(v),
  priceCents: toCents(text(v, "homePrice")),
  equityCents: toCents(text(v, "homeEquity")),
  renovationCents: toCents(text(v, "homeRenovation")),
  rentCents: toCents(text(v, "homeRent")),
  rate: toShare(text(v, "homeRate"), 0, 20),
  years: toYears(text(v, "homeYears")),
  maintenance: toShare(text(v, "homeMaintenance"), 0, 10),
  adminMonthlyCents: toCents(text(v, "homeAdmin")),
});

const names = { property: h.buy, investment: h.rentName };

export default {
  defaults: { ...sharedDefaults, homeKind: "flat", homePrice: euroText(400_000), homeEquity: euroText(100_000), homeRent: euroText(1_300), homeRate: "4", homeYears: "20", homeRenovation: euroText(0), ...costs("flat"), real: false },
  incomplete: p.incomplete,
  follow: (key, value): Values => (key === "homeKind" ? costs(value as HomeKind) : {}),
  fields: [
    { key: "homeKind", label: h.kind, kind: "choice", options: [{ value: "flat", label: h.flat }, { value: "house", label: h.house }] },
    euro("homePrice", p.price),
    stateField,
    euro("homeEquity", p.equity, p.equityInfo),
    euro("homeRent", h.rent, h.rentInfo),
    number("homeRate", p.rate, p.rateInfo),
    repaymentField,
    number("homeYears", h.years, h.yearsInfo, { ...years, half: false }),
    ...growthFields,
    number("homeMaintenance", h.maintenance, h.maintenanceInfo, more),
    euro("homeAdmin", h.admin, h.adminInfo, { ...more, half: true }),
    euro("homeRenovation", h.renovation, undefined, more),
    ...sharedFields,
  ],
  compute(v) {
    const input = toInput(v);
    if (input.priceCents <= 0 || input.rentCents <= 0) return null;
    const result = compareHome(input);
    const last = result.rows[result.rows.length - 1];
    const month = result.firstMonth;
    const sideCosts = input.priceCents * input.sideCosts;
    const buyerNet = last.property - (last.propertyValue - result.sellingCosts - last.balance);
    const together = Math.max(month.rent, month.payment + month.maintenance + month.admin);
    const even = (key: keyof HomeInput, low: number, high: number) => tippingPoint(compareHome, input, key, low, high);
    return propertyView(v, input, {
      names,
      start: result.start,
      rows: result.rows,
      breakEvenYear: result.breakEvenYear,
      tipping: [
        { label: h.rent, current: input.rentCents, even: even("rentCents", input.rentCents / 10, input.rentCents * 10), unit: "euro" },
        { label: p.price, current: input.priceCents, even: even("priceCents", input.priceCents / 5, input.priceCents * 5), unit: "euro" },
        { label: p.priceGrowth, current: input.priceGrowth, even: even("priceGrowth", -0.05, 0.12), unit: "percent" },
        { label: p.return, current: input.annualReturn, even: even("annualReturn", -0.02, 0.15), unit: "percent" },
      ],
      scenario: (growth, offset) => compareHome({ ...input, priceGrowth: input.priceGrowth + growth, annualReturn: input.annualReturn + offset }).advantage,
      notes: [
        input.equityCents < sideCosts && fill(p.noteSideCosts, { amount: formatEurCompact(sideCosts) }),
        result.loan > 0 && input.years < input.fixedYears && p.notePenalty,
      ],
      tiles: [
        { label: p.loan, value: formatEurCompact(result.loan), note: fill(p.sideCostsNote, { amount: formatEurCompact(sideCosts) }) },
        { label: h.monthlyBuy, value: formatEurCompact(month.payment + month.maintenance + month.admin), note: fill(h.monthlyRent, { amount: formatEurCompact(month.rent) }) },
        { label: p.priceToRent, value: formatDecimal(result.priceToRent), note: p.priceToRentNote },
      ],
      sections: [
        {
          title: h.monthTitle,
          text: fill(month.difference >= 0 ? h.monthDescription : h.monthDescriptionBuyer, { amount: formatEurCompact(Math.abs(month.difference)) }),
          columns: [
            { name: names.property, lines: [amount(h.payment, month.payment), amount(h.maintenance, month.maintenance), ...(month.admin > 0 ? [amount(h.admin, month.admin)] : []), ...(month.difference < 0 ? [amount(h.invested, -month.difference)] : []), amount(h.sum, together, true)] },
            { name: names.investment, lines: [amount(h.rentName2, month.rent), ...(month.difference > 0 ? [amount(h.invested, month.difference)] : []), amount(h.sum, together, true)] },
          ],
        },
        {
          title: wealthTitle(last.year),
          columns: [
            { name: names.property, lines: [amount(p.value, last.propertyValue), amount(p.balance, -last.balance), amount(p.selling, -result.sellingCosts), ...(buyerNet > 1 ? [amount(p.depotNet, buyerNet)] : []), amount(p.net, last.property, true)] },
            { name: names.investment, lines: [amount(p.depot, result.renterDepot), amount(p.depotTax, last.investment - result.renterDepot), amount(p.net, last.investment, true)] },
          ],
        },
        {
          title: p.yearByYear,
          closed: true,
          table: { head: [p.year, p.value, p.balance, fill(p.netOf, { name: names.property }), fill(p.netOf, { name: names.investment })], rows: result.rows.map((r) => [String(r.year), ...[r.propertyValue, r.balance, r.property, r.investment].map(formatEurCompact)]) },
        },
      ],
    });
  },
} satisfies Calculator;
