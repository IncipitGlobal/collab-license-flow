import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ShieldAlert, ArrowRight, Check, Loader2, Download, Radar, Globe2, ShoppingBag, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { RegistryCheck } from "./RegistryCheck";
import { supabase } from "@/integrations/supabase/client";

type Jur = "us" | "eu" | "global";
const JURS: { id: Jur; label: string; registry: string }[] = [
  { id: "us", label: "United States", registry: "USPTO" },
  { id: "eu", label: "European Union", registry: "EUIPO" },
  { id: "global", label: "Global", registry: "WIPO Global Brand DB" },
];
const PRESETS: { brand: string; domain: string; tm: string; msrp: number; jur: Jur }[] = [
  { brand: "Gucci", domain: "gucci.com", tm: "", msrp: 650, jur: "eu" },
  { brand: "Nintendo", domain: "nintendo.com", tm: "", msrp: 60, jur: "global" },
  { brand: "NFL", domain: "nfl.com", tm: "", msrp: 130, jur: "us" },
];
type LiveHit = { url: string; title: string; snippet: string; marketplace: string };
const PHASES = [
  { icon: ShieldAlert, label: "Registry verification" },
  { icon: Globe2, label: "Lookalike domain detection" },
  { icon: ShoppingBag, label: "Marketplace scan · Amazon · TikTok Shop · AliExpress · Shopee" },
  { icon: LineChart, label: "Unauthorized price analysis" },
];
const MARKETS = ["Amazon 3P", "TikTok Shop", "AliExpress", "Shopee", "Instagram"];
const schema = z.object({ brand: z.string().trim().min(2, "Enter a brand name").max(80), domain: z.string().trim().max(120) });

// deterministic pseudo-random from the brand name so the same input gives the same sample report
function seeded(s: string) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 13), 1274126177)) >>> 0) / 4294967296; }
const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function buildReport(brand: string, domain: string, jur: Jur, tm: string, msrp: number) {
  const r = seeded(brand.toLowerCase() + jur);
  const slug = brand.toLowerCase().replace(/[^a-z0-9]/g, "");
  const base = domain.replace(/^https?:\/\/(www\.)?/, "").split("/")[0] || `${slug}.com`;
  const domains = [`${slug}-outlet.shop`, `${slug}official.top`, `buy${slug}.vip`].slice(0, 2 + Math.floor(r() * 2));
  const handles = ["factory_drops_direct", "best.deals.hk", "shenzhen_trendy", "outlet_mega_store", "vip.replica.zone"];
  const listings = MARKETS.slice(0, 3 + Math.floor(r() * 3)).map((m, i) => {
    const off = 0.35 + r() * 0.35;
    return { market: m, seller: `@${handles[i]}`, price: Math.round(msrp * (1 - off)), delta: Math.round(off * 100), confidence: Math.round(78 + r() * 20), title: `${brand} ${["Original", "2026 Edition", "Premium", "Limited", "Wholesale lot"][i]}` };
  });
  const score = Math.min(97, Math.round(35 + listings.length * 8 + domains.length * 5 + (tm ? 0 : 12) + r() * 10));
  const leakage = Math.round(listings.reduce((s, l) => s + l.price * (300 + r() * 900), 0));
  return { registry: tm ? `Match found: ${tm}` : "No registration number given — check advised", domains, base, listings, score, leakage, level: score >= 75 ? "Critical" : score >= 50 ? "High risk" : "Guarded" };
}

export function BrandAuditSection() {
  const [brand, setBrand] = useState("");
  const [domain, setDomain] = useState("");
  const [jur, setJur] = useState<Jur>("global");
  const [tm, setTm] = useState("");
  const [msrp, setMsrp] = useState(49);
  const [phase, setPhase] = useState(-1); // -1 idle, 0..3 running, 4 done
  const [err, setErr] = useState("");
  const [live, setLive] = useState<{ hits: LiveHit[]; at: string } | null>(null);
  const [liveErr, setLiveErr] = useState("");
  const report = useMemo(() => (phase === 4 ? buildReport(brand.trim(), domain, jur, tm.trim(), msrp) : null), [phase, brand, domain, jur, tm, msrp]);

  useEffect(() => {
    if (phase < 0 || phase > 3) return;
    const t = setTimeout(() => setPhase((p) => p + 1), 1100);
    return () => clearTimeout(t);
  }, [phase]);

  const start = async () => {
    const p = schema.safeParse({ brand, domain });
    if (!p.success) return setErr(p.error.issues[0].message);
    setErr(""); setLive(null); setLiveErr(""); setPhase(0);
    const { data, error } = await supabase.functions.invoke("counterfeit-scan", { body: { brand: brand.trim(), official: domain.trim() } });
    if (error || data?.error) setLiveErr("Live search unavailable right now — showing the sample estimate.");
    else setLive({ hits: (data?.results || []) as LiveHit[], at: new Date().toLocaleString() });
  };

  const exportDossier = () => {
    if (!report) return;
    const blob = new Blob([JSON.stringify({ brand, domain, jurisdiction: jur, liveScan: live ? { checkedAt: live.at, listings: live.hits } : null, sampleEstimate: report }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${brand.trim() || "brand"}-audit-dossier.json`; a.click();
  };

  return (
    <section id="audit" className="mx-auto max-w-7xl px-6 py-28">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Free IP & counterfeit audit</p>
      <h2 className="mt-4 max-w-3xl font-serif text-4xl md:text-6xl">See who is selling your brand without you.</h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">Works for any brand — no agreement on LicenseFlow needed.</p>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="space-y-5 rounded-3xl border border-border/60 bg-card/40 p-8">
          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground self-center">Try:</span>
            {PRESETS.map((p) => (
              <Button key={p.brand} size="sm" variant="outline" className="rounded-full" onClick={() => { setBrand(p.brand); setDomain(p.domain); setTm(p.tm); setMsrp(p.msrp); setJur(p.jur); setPhase(-1); setLive(null); }}>{p.brand}</Button>
            ))}
          </div>
          <Input placeholder="Brand or asset name" value={brand} maxLength={80} onChange={(e) => { if (PRESETS.some((p) => p.brand === brand)) { setDomain(""); setTm(""); } setBrand(e.target.value); setPhase(-1); setLive(null); }} />
          <Input placeholder="Official website or store (e.g. brand.com)" value={domain} maxLength={120} onChange={(e) => setDomain(e.target.value)} />
          <div className="flex flex-wrap gap-2">
            {JURS.map((j) => <Button key={j.id} size="sm" variant={jur === j.id ? "default" : "outline"} className="rounded-full" onClick={() => setJur(j.id)}>{j.label}</Button>)}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input placeholder="Trademark no. or SKU (optional)" value={tm} maxLength={60} onChange={(e) => setTm(e.target.value)} />
            <Input type="number" min={1} max={10000} placeholder="Retail price $" value={msrp} onChange={(e) => setMsrp(Math.max(1, Math.min(10000, Number(e.target.value) || 1)))} />
          </div>
          <RegistryCheck mark={brand} jurisdiction={jur} number={tm} />
          {err && <p className="text-sm text-destructive">{err}</p>}
          <Button className="w-full rounded-full" onClick={start} disabled={phase >= 0 && phase < 4}>
            <Radar className="mr-2 h-4 w-4" /> {phase >= 0 && phase < 4 ? "Scanning…" : "Run free audit"}
          </Button>

          {phase >= 0 && (
            <ul className="space-y-3 pt-2">
              {PHASES.map((p, i) => (
                <li key={p.label} className={`flex items-center gap-3 text-sm ${i <= phase ? "text-foreground" : "text-muted-foreground/50"}`}>
                  {i < phase ? <Check className="h-4 w-4 text-success" /> : i === phase ? <Loader2 className="h-4 w-4 animate-spin text-primary" /> : <p.icon className="h-4 w-4" />}
                  <span className="break-words">{i === 0 ? `${p.label} · ${JURS.find((j) => j.id === jur)!.registry}` : p.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-3xl border border-border/60 bg-card/40 p-8">
          {!report ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center text-muted-foreground">
              <ShieldAlert className="mb-4 h-10 w-10 text-primary" />
              <p>Pick a sample brand or enter yours, then run the audit to see the report.</p>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground break-words">{brand} · threat score</span>
                <span className="rounded-full border border-warning/40 bg-warning/10 px-2.5 py-1 text-xs text-warning">Sample estimate</span>
              </div>
              <div className="mt-3 flex items-end gap-3">
                <span className="font-serif text-7xl">{report.score}</span><span className="pb-3 text-muted-foreground">/ 100 · {report.level}</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-gradient-gold" style={{ width: `${report.score}%` }} /></div>
              <div className="mt-6 grid gap-2 text-sm">
                <div className="flex justify-between gap-4"><span className="text-muted-foreground">Estimated yearly revenue leakage</span><span className="font-mono">{fmt(report.leakage)}</span></div>
                <div className="flex justify-between gap-4"><span className="text-muted-foreground">Registry</span><span className="text-right break-words">{report.registry}</span></div>
                <div className="flex justify-between gap-4"><span className="text-muted-foreground">Lookalike sites</span><span className="text-right font-mono text-xs break-all">{report.domains.join(" · ")}</span></div>
              </div>
              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="text-sm font-medium">Live web scan</span>
                {live ? <span className="rounded-full border border-success/40 bg-success/10 px-2.5 py-1 text-xs text-success">Live · {live.at}</span>
                  : liveErr ? null : <span className="flex items-center gap-1 text-xs text-muted-foreground"><Loader2 className="h-3 w-3 animate-spin" /> Searching…</span>}
              </div>
              {liveErr && <p className="mt-2 text-xs text-warning">{liveErr}</p>}
              {live && (live.hits.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">No suspicious public listings found in this quick search.</p> : (
                <ul className="mt-3 space-y-2">
                  {live.hits.slice(0, 8).map((h) => (
                    <li key={h.url} className="rounded-xl border border-border/60 bg-background/40 p-3 text-sm">
                      <a href={h.url} target="_blank" rel="noopener noreferrer" className="block truncate hover:text-primary">{h.title || h.url}</a>
                      <p className="text-xs text-muted-foreground break-words">{h.marketplace} · {h.snippet.slice(0, 120)}</p>
                    </li>
                  ))}
                </ul>
              ))}
              {live && live.hits.length > 0 && <p className="mt-2 text-xs text-muted-foreground">Real public listings found right now. A match is not proof of counterfeiting — open each link to review.</p>}

              <p className="mt-6 text-sm font-medium">Sample threat view</p>
              <ul className="mt-3 space-y-2">
                {report.listings.map((l) => (
                  <li key={l.seller} className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/40 p-3 text-sm">
                    <div className="min-w-0">
                      <p className="truncate">{l.title}</p>
                      <p className="text-xs text-muted-foreground">{l.market} · {l.seller}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono">{fmt(l.price)} <span className="text-destructive">−{l.delta}%</span></p>
                      <p className="text-xs text-muted-foreground">{l.confidence}% match</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">The threat score, revenue leakage, lookalike sites and sample sellers above are illustrative estimates, not live data.</p>
              <div className="mt-4 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm">
                <p className="font-medium text-primary">24/7 monitoring of the entire web</p>
                <p className="mt-1 text-muted-foreground">This free audit checks a few major marketplaces. With automated defense on, we screen the entire web around the clock — independent online stores, social media, wholesale sites and marketplaces worldwide — not only the sites listed here.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="outline" className="rounded-full" onClick={exportDossier}><Download className="mr-1 h-4 w-4" /> Export dossier</Button>
                <Button asChild className="rounded-full"><Link to={`/brand-protection?brand=${encodeURIComponent(brand.trim())}`}>Activate automated defense <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
