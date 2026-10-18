// Pre-scan exposure estimator for the landing "Free Brand Audit".
// This is NOT a live scan: it scores exposure from the visitor's inputs
// (category risk, channel spread, registration coverage, price point).

export type AuditCategory = "toys" | "fashion" | "sports" | "entertainment" | "cosmetics" | "automotive" | "publishing" | "other";
export type AuditRegion = "us" | "eu" | "apac" | "global";

export interface AuditInput {
  category: AuditCategory;
  region: AuditRegion;
  registered: boolean;
  avgPrice: number; // USD
  annualSales: number; // USD
}

const CATEGORY_RISK: Record<AuditCategory, number> = {
  toys: 30, fashion: 34, sports: 30, entertainment: 28, cosmetics: 32, automotive: 18, publishing: 14, other: 20,
};
const REGION_RISK: Record<AuditRegion, number> = { us: 14, eu: 12, apac: 24, global: 28 };

// Typical share of revenue lost to counterfeits by score band (illustrative).
export function leakageRate(score: number): number {
  if (score >= 75) return 0.09;
  if (score >= 50) return 0.05;
  return 0.02;
}

export function runAudit(input: AuditInput) {
  const priceRisk = input.avgPrice >= 200 ? 20 : input.avgPrice >= 50 ? 14 : 8;
  const regRisk = input.registered ? 0 : 18;
  const score = Math.min(100, CATEGORY_RISK[input.category] + REGION_RISK[input.region] + priceRisk + regRisk);
  const level = score >= 75 ? "high" : score >= 50 ? "elevated" : "low";
  const leakage = Math.round(input.annualSales * leakageRate(score));
  return { score, level, leakage } as const;
}
