import { useState } from "react";
import { Link } from "react-router-dom";
import { ShieldAlert, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { runAudit, type AuditCategory, type AuditRegion } from "@/lib/brandAudit";

const CATS: { id: AuditCategory; label: string }[] = [
  { id: "toys", label: "Toys" }, { id: "fashion", label: "Fashion" }, { id: "sports", label: "Sports" },
  { id: "entertainment", label: "Entertainment" }, { id: "cosmetics", label: "Cosmetics" },
  { id: "automotive", label: "Automotive" }, { id: "publishing", label: "Publishing" }, { id: "other", label: "Other" },
];
const REGIONS: { id: AuditRegion; label: string }[] = [
  { id: "global", label: "Worldwide" }, { id: "us", label: "North America" }, { id: "eu", label: "Europe" }, { id: "apac", label: "APAC" },
];
const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function BrandAuditSection() {
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState<AuditCategory>("toys");
  const [region, setRegion] = useState<AuditRegion>("global");
  const [registered, setRegistered] = useState(true);
  const [price, setPrice] = useState([60]);
  const [sales, setSales] = useState([2_000_000]);
  const r = runAudit({ category, region, registered, avgPrice: price[0], annualSales: sales[0] });

  return (
    <section id="audit" className="mx-auto max-w-7xl px-6 py-28">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Free brand audit</p>
      <h2 className="mt-4 max-w-3xl font-serif text-4xl md:text-6xl">How exposed is your brand to counterfeits?</h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">Works for any brand — no agreement on LicenseFlow needed. Answer five questions and get your exposure score.</p>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="space-y-6 rounded-3xl border border-border/60 bg-card/40 p-8">
          <Input placeholder="Your brand or IP name" value={brand} maxLength={80} onChange={(e) => setBrand(e.target.value)} />
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => <Button key={c.id} size="sm" variant={category === c.id ? "default" : "outline"} className="rounded-full" onClick={() => setCategory(c.id)}>{c.label}</Button>)}
          </div>
          <div className="flex flex-wrap gap-2">
            {REGIONS.map((x) => <Button key={x.id} size="sm" variant={region === x.id ? "default" : "outline"} className="rounded-full" onClick={() => setRegion(x.id)}>{x.label}</Button>)}
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant={registered ? "default" : "outline"} className="rounded-full" onClick={() => setRegistered(true)}>Trademark registered</Button>
            <Button size="sm" variant={!registered ? "default" : "outline"} className="rounded-full" onClick={() => setRegistered(false)}>Not registered</Button>
          </div>
          <div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Average product price</span><span className="font-mono">{fmt(price[0])}</span></div>
            <Slider className="mt-3" min={5} max={500} step={5} value={price} onValueChange={setPrice} />
          </div>
          <div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Annual sales</span><span className="font-mono">{fmt(sales[0])}</span></div>
            <Slider className="mt-3" min={100_000} max={50_000_000} step={100_000} value={sales} onValueChange={setSales} />
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-card/40 p-8">
          <div className="flex items-center gap-3"><ShieldAlert className="h-6 w-6 text-primary" /><span className="text-sm text-muted-foreground break-words">{brand || "Your brand"} · exposure score</span></div>
          <div className="mt-4 flex items-end gap-3">
            <span className="font-serif text-7xl">{r.score}</span><span className="pb-3 text-muted-foreground">/ 100 · {r.level} risk</span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-gradient-gold transition-all" style={{ width: `${r.score}%` }} /></div>
          <div className="mt-8 flex justify-between text-sm"><span className="text-muted-foreground">Estimated yearly revenue at risk</span><span className="font-mono">{fmt(r.leakage)}</span></div>
          <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
            <li>• Next step: a live scan of marketplaces, social shops and lookalike sites</li>
            <li>• Every listing found is captured and sealed as evidence</li>
            <li>• Ready-to-send cease and desist notices, then escalation</li>
          </ul>
          <p className="mt-6 text-xs text-muted-foreground">Estimate from our risk model, based on category, region, registration and price. Not a live scan of your brand.</p>
          <Button asChild className="mt-8 rounded-full"><Link to="/brand-protection">Start monitoring <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
        </div>
      </div>
    </section>
  );
}
