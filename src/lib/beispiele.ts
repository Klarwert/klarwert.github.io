/** Vorgaben des Rechners „Mieten oder kaufen“, wie sie in der App stehen. */
import type { HomeInput } from "@app/lib/rechner/immobilie";

export const homeExample = (rentCents = 130_000): HomeInput => ({
  priceCents: 40_000_000, equityCents: 10_000_000, renovationCents: 0, rentCents, rate: 0.04, years: 20, maintenance: 0.01, adminMonthlyCents: 3_000,
  sideCosts: 0.055 + 0.02 + 0.0357, repayment: 0.02, fixedYears: 10, followUpRate: 0.045, specialCents: 0, rentGrowth: 0.02, costGrowth: 0.02, priceGrowth: 0.02,
  sellingCosts: 0.0357, annualReturn: 0.06, ter: 0.002, capitalTax: 0.26375, allowanceCents: 100_000,
});
