import { describe, it, expect } from "vitest";
import { runAudit } from "./brandAudit";

describe("runAudit", () => {
  it("unregistered global luxury toys score high and leak 9%", () => {
    const r = runAudit({ category: "toys", region: "global", registered: false, avgPrice: 250, annualSales: 1_000_000 });
    expect(r.score).toBe(96);
    expect(r.level).toBe("high");
    expect(r.leakage).toBe(90_000);
  });
  it("registered US publishing at low price is low risk", () => {
    const r = runAudit({ category: "publishing", region: "us", registered: true, avgPrice: 20, annualSales: 500_000 });
    expect(r.score).toBe(36);
    expect(r.level).toBe("low");
    expect(r.leakage).toBe(10_000);
  });
});
