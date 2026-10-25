// Indicative royalty-rate bands (% of net wholesale sales) produced by the LicenseFlow
// deal-structure engine. Reference ranges, not quotes.
export type Band = { low: number; median: number; high: number };

export const BENCHMARKS: Record<string, Band> = {
  brands: { low: 5, median: 8, high: 12 },
  creators: { low: 8, median: 12, high: 20 },
  entertainment: { low: 8, median: 10, high: 14 },
  media: { low: 3, median: 6, high: 10 },
  sports: { low: 8, median: 12, high: 15 },
  toys: { low: 6, median: 9, high: 12 },
  automotive: { low: 2, median: 4, high: 6 },
  publishing: { low: 7, median: 10, high: 15 },
  tourism: { low: 5, median: 8, high: 12 },
  law: { low: 3, median: 5, high: 8 },
  business: { low: 3, median: 6, high: 10 },
  food: { low: 3, median: 5, high: 8 },
  events: { low: 8, median: 12, high: 16 },
};

/** Wholesale price is typically ~50% of retail. */
export const WHOLESALE_RATIO = 0.5;

export type DealInput = {
  sales: number; // annual gross sales
  base: "wholesale" | "retail"; // what the sales figure represents
  deductions: number; // % allowed deductions (returns, discounts), capped at 15
  advance: number; // upfront advance / minimum guarantee
  territory?: Territory;
};

export type Territory = "worldwide" | "na" | "eu" | "apac";
/** Rate multiplier per territory (NA pays a premium, EU nets out VAT/duty). */
export const TERRITORY_FACTOR: Record<Territory, number> = { worldwide: 1, na: 1.1, eu: 0.9, apac: 1.05 };

export function simulateDeal(vertical: string, d: DealInput) {
  const raw = BENCHMARKS[vertical] ?? BENCHMARKS.business;
  const f = TERRITORY_FACTOR[d.territory ?? "worldwide"];
  const k = (n: number) => Math.round(n * f * 10) / 10;
  const band = { low: k(raw.low), median: k(raw.median), high: k(raw.high) };
  const wholesale = d.base === "retail" ? d.sales * WHOLESALE_RATIO : d.sales;
  const ded = Math.min(Math.max(d.deductions, 0), 15) / 100;
  const netBase = wholesale * (1 - ded);
  const r = (p: number) => netBase * (p / 100);
  const royalties = { low: r(band.low), median: r(band.median), high: r(band.high) };
  const monthly = royalties.median / 12;
  const recoupMonths = d.advance > 0 && monthly > 0 ? Math.ceil(d.advance / monthly) : 0;
  const year1Payout = Math.max(royalties.median, d.advance);
  return { band, netBase, royalties, recoupMonths, year1Payout };
}
