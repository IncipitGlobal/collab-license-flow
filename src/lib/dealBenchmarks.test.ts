import { describe, it, expect } from "vitest";
import { simulateDeal } from "./dealBenchmarks";

describe("simulateDeal", () => {
  it("converts retail to wholesale and applies deductions", () => {
    const s = simulateDeal("toys", { sales: 2_000_000, base: "retail", deductions: 10, advance: 0 });
    expect(s.netBase).toBe(900_000);
    expect(s.royalties.median).toBe(81_000);
  });
  it("caps deductions at 15%", () => {
    const s = simulateDeal("toys", { sales: 1_000_000, base: "wholesale", deductions: 40, advance: 0 });
    expect(s.netBase).toBe(850_000);
  });
  it("computes recoupment months and minimum-guarantee floor", () => {
    const s = simulateDeal("sports", { sales: 1_000_000, base: "wholesale", deductions: 0, advance: 200_000 });
    expect(s.royalties.median).toBe(120_000);
    expect(s.recoupMonths).toBe(20);
    expect(s.year1Payout).toBe(200_000);
  });
});

describe("territory factor", () => {
  it("North America raises the median toy rate from 9% to 9.9%", () => {
    const r = simulateDeal("toys", { sales: 1_000_000, base: "wholesale", deductions: 0, advance: 0, territory: "na" });
    expect(r.band.median).toBe(9.9);
  });
  it("Europe lowers it to 8.1%", () => {
    const r = simulateDeal("toys", { sales: 1_000_000, base: "wholesale", deductions: 0, advance: 0, territory: "eu" });
    expect(r.band.median).toBe(8.1);
  });
});
