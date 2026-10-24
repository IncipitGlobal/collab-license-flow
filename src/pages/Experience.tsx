import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, FileSignature, Radar, Coins, Fingerprint, Lock, Unlock,
  CheckCircle2, Circle, Play, RotateCcw, ShieldAlert, Gavel, Handshake, Globe2,
  Sparkles, Clock, UserRound, Sun, Moon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { simulateDeal, BENCHMARKS, type Territory } from "@/lib/dealBenchmarks";
import { cn } from "@/lib/utils";

/* ---------- shared bits ---------- */

const fmt = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}M` : n >= 1000 ? `$${Math.round(n / 1000)}k` : `$${Math.round(n)}`;

function Tilt({ children, className, max = 5 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ x: 0, y: 0 });
  return (
    <div style={{ perspective: 1200 }} className={className}>
      <div
        ref={ref}
        onMouseMove={(e) => {
          const r = ref.current!.getBoundingClientRect();
          setT({
            x: ((e.clientY - r.top) / r.height - 0.5) * -max,
            y: ((e.clientX - r.left) / r.width - 0.5) * max,
          });
        }}
        onMouseLeave={() => setT({ x: 0, y: 0 })}
        className="pg-tilt h-full"
        style={{ transform: `rotateX(${t.x}deg) rotateY(${t.y}deg)` }}
      >
        {children}
      </div>
    </div>
  );
}

async function sha256(text: string): Promise<string> {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, "0").repeat(8).slice(0, 64);
  }
}

/* ---------- Engine 1: Smart Licensing ---------- */

const SLA_STEPS = [
  "Agreement setup", "Parties & entities", "IP assets", "Territory & market", "Financial terms",
  "Royalty distribution", "Payment terms", "Reporting & audit", "Performance", "Co-branding",
  "Legal safeguards", "Verification tokens", "Scenario simulation", "Signatures", "Activation",
];

const COLLABORATORS = ["Elena (Licensor)", "Marcus (Licensee)", "A. Chen (Counsel)"];

function SmartLicensingEngine() {
  const [done, setDone] = useState<number[]>([0, 1, 2, 3]);
  const [lock, setLock] = useState<{ step: number; by: string; left: number } | null>(null);
  const [seal, setSeal] = useState<string | null>(null);
  const [sealing, setSealing] = useState(false);

  // Simulated live collaboration: a field lock appears for ~4s, then releases.
  useEffect(() => {
    const id = setInterval(() => {
      setLock((cur) => {
        if (cur) return cur.left <= 1 ? null : { ...cur, left: cur.left - 1 };
        if (Math.random() < 0.55) {
          const step = Math.floor(Math.random() * SLA_STEPS.length);
          return { step, by: COLLABORATORS[Math.floor(Math.random() * COLLABORATORS.length)], left: 4 };
        }
        return null;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const toggle = (i: number) =>
    setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));

  const sealAgreement = async () => {
    setSealing(true);
    const payload = JSON.stringify({ steps: done.sort(), at: new Date().toISOString(), parties: COLLABORATORS });
    const hash = await sha256(payload);
    setTimeout(() => { setSeal(hash); setSealing(false); }, 700);
  };

  const pct = Math.round((done.length / SLA_STEPS.length) * 100);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <Tilt className="h-full">
        <div className="pg-glass relative h-full overflow-hidden rounded-3xl p-6">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5" />
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">SLA-7741 · Master Toy License</span>
            <span className="flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[11px] text-accent">
              <span className="pg-pulse-dot h-1.5 w-1.5 rounded-full bg-accent" /> Live collaboration
            </span>
          </div>

          <div className="relative mt-5">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{done.length} of {SLA_STEPS.length} steps complete</span><span>{pct}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div className="h-full bg-gradient-gold transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="relative mt-5 grid max-h-[320px] grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
            {SLA_STEPS.map((s, i) => {
              const isDone = done.includes(i);
              const isLocked = lock?.step === i;
              return (
                <button
                  key={s}
                  onClick={() => toggle(i)}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-sm transition-all",
                    isDone ? "border-success/30 bg-success/10" : "border-border bg-background/40 hover:border-primary/40",
                    isLocked && "border-warning/50 bg-warning/10"
                  )}
                >
                  {isLocked ? (
                    <Lock className="h-3.5 w-3.5 shrink-0 text-warning" />
                  ) : isDone ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-success" />
                  ) : (
                    <Circle className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  )}
                  <span className="min-w-0 flex-1 truncate">{i + 1}. {s}</span>
                  {isLocked && <span className="font-mono text-[10px] text-warning">{lock.left}s</span>}
                </button>
              );
            })}
          </div>

          <div className="relative mt-4 flex h-8 items-center gap-2 text-xs text-muted-foreground">
            {lock ? (
              <>
                <UserRound className="h-3.5 w-3.5 text-warning" />
                <span><span className="text-foreground">{lock.by}</span> is editing “{SLA_STEPS[lock.step]}” — field locked for {lock.left}s</span>
              </>
            ) : (
              <>
                <Unlock className="h-3.5 w-3.5 text-success" />
                <span>All fields free — click any step to toggle its status</span>
              </>
            )}
          </div>
        </div>
      </Tilt>

      <Tilt className="h-full" max={4}>
        <div className="pg-glass relative flex h-full flex-col overflow-hidden rounded-3xl p-6">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-accent/10 via-transparent to-primary/5" />
          <span className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Cryptographic seal</span>
          <h3 className="relative mt-3 font-display text-2xl leading-tight">Zero blockchain. Full proof.</h3>
          <p className="relative mt-2 text-sm text-muted-foreground">
            Every agreement state is fingerprinted with SHA-256 in your browser. Tamper-evident, gas-free, legally binding.
          </p>

          <div className="relative mt-5 flex-1 rounded-2xl border border-border bg-background/50 p-4">
            {seal ? (
              <>
                <div className="flex items-center gap-2 text-success">
                  <Fingerprint className="h-4 w-4" />
                  <span className="text-sm font-medium">Agreement sealed</span>
                </div>
                <p className="mt-3 break-all font-mono text-[11px] leading-relaxed text-muted-foreground">{seal}</p>
                <p className="mt-3 text-[11px] text-muted-foreground">
                  Sealed {done.length}/{SLA_STEPS.length} steps · {COLLABORATORS.length} parties · {new Date().toLocaleTimeString()}
                </p>
              </>
            ) : (
              <div className="flex h-full min-h-[120px] flex-col items-center justify-center gap-2 text-center">
                <Fingerprint className={cn("h-8 w-8 text-muted-foreground", sealing && "pg-pulse-dot text-primary")} />
                <p className="text-sm text-muted-foreground">{sealing ? "Computing fingerprint…" : "No seal yet — toggle steps above, then seal the current state."}</p>
              </div>
            )}
          </div>

          <Button onClick={sealAgreement} disabled={sealing} className="relative mt-4 w-full bg-gradient-gold font-semibold text-primary-foreground hover:opacity-90">
            {sealing ? "Sealing…" : seal ? "Re-seal current state" : "Seal agreement state"}
          </Button>
        </div>
      </Tilt>
    </div>
  );
}

/* ---------- Engine 2: Brand Defense ---------- */

type Finding = {
  id: number; marketplace: string; title: string; priceDelta: number; risk: number;
  status: "flagged" | "takedown" | "converted";
};

const MARKETPLACES = ["Amazon", "eBay", "Etsy", "AliExpress", "TikTok Shop", "Instagram", "Shopee", "Mercado Libre"];
const ITEMS = ["logo hoodie", "character figure", "branded cap", "phone case", "poster print", "plush toy", "jersey replica", "sticker pack"];

function BrandDefenseEngine() {
  const [scanning, setScanning] = useState(false);
  const [findings, setFindings] = useState<Finding[]>([]);
  const [sweeps, setSweeps] = useState(0);
  const idRef = useRef(1);

  useEffect(() => {
    if (!scanning) return;
    const id = setInterval(() => {
      if (Math.random() < 0.7) {
        const finding: Finding = {
          id: idRef.current++,
          marketplace: MARKETPLACES[Math.floor(Math.random() * MARKETPLACES.length)],
          title: ITEMS[Math.floor(Math.random() * ITEMS.length)],
          priceDelta: -(35 + Math.round(Math.random() * 50)),
          risk: 55 + Math.round(Math.random() * 44),
          status: "flagged",
        };
        setFindings((f) => [finding, ...f].slice(0, 6));
      }
    }, 1400);
    return () => clearInterval(id);
  }, [scanning]);

  const act = (id: number, status: Finding["status"]) =>
    setFindings((f) => f.map((x) => (x.id === id ? { ...x, status } : x)));

  const reset = () => { setFindings([]); setSweeps(0); setScanning(false); };
  const flagged = findings.filter((f) => f.status === "flagged").length;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <Tilt className="h-full">
        <div className="pg-glass relative flex h-full flex-col overflow-hidden rounded-3xl p-6">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-primary/5" />
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Autonomous sentry · 8 surfaces</span>
            <span className={cn("flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px]",
              scanning ? "border-accent/40 bg-accent/10 text-accent" : "border-border bg-background/40 text-muted-foreground")}>
              <span className={cn("h-1.5 w-1.5 rounded-full", scanning ? "pg-pulse-dot bg-accent" : "bg-muted-foreground")} />
              {scanning ? "Sweeping" : "Idle"}
            </span>
          </div>

          {/* radar */}
          <div className="relative mx-auto mt-6 h-56 w-56">
            <div className="absolute inset-0 rounded-full border border-accent/20" />
            <div className="absolute inset-6 rounded-full border border-accent/15" />
            <div className="absolute inset-12 rounded-full border border-accent/10" />
            <div className="absolute inset-[72px] rounded-full border border-accent/25 bg-accent/5" />
            <div className={cn("absolute inset-0 rounded-full pg-radar-sweep", !scanning && "paused")} />
            {scanning && findings.slice(0, 4).map((f, i) => (
              <span
                key={f.id}
                className="pg-pulse-dot absolute h-2 w-2 rounded-full bg-destructive"
                style={{ top: `${18 + ((f.id * 29 + i * 13) % 60)}%`, left: `${20 + ((f.id * 41 + i * 17) % 58)}%` }}
              />
            ))}
            <div className="absolute inset-0 flex items-center justify-center">
              <Radar className={cn("h-6 w-6", scanning ? "text-accent" : "text-muted-foreground")} />
            </div>
          </div>

          <div className="relative mt-6 grid grid-cols-3 gap-3 text-center">
            {[
              [String(sweeps), "Sweeps"],
              [String(findings.length), "Findings"],
              [String(flagged), "Open threats"],
            ].map(([v, l]) => (
              <div key={l} className="pg-glass-soft rounded-xl p-3">
                <div className="text-lg font-semibold text-primary">{v}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>

          <div className="relative mt-4 flex gap-2">
            <Button
              onClick={() => { setScanning((s) => !s); if (!scanning) setSweeps((n) => n + 1); }}
              className="flex-1 bg-gradient-gold font-semibold text-primary-foreground hover:opacity-90"
            >
              <Play className="mr-2 h-4 w-4" /> {scanning ? "Pause sweep" : "Start sweep"}
            </Button>
            <Button variant="outline" onClick={reset} className="border-border bg-background/40">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
          <p className="relative mt-3 text-center text-[11px] text-muted-foreground">Simulated sweep — the production engine scans real marketplaces every 6 hours.</p>
        </div>
      </Tilt>

      <Tilt className="h-full" max={4}>
        <div className="pg-glass relative flex h-full flex-col overflow-hidden rounded-3xl p-6">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-primary/10 via-transparent to-accent/5" />
          <span className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Threat queue</span>
          <h3 className="relative mt-3 font-display text-2xl leading-tight">Flag. Prove. Enforce — or convert.</h3>

          <div className="relative mt-4 flex-1 space-y-2 overflow-y-auto">
            {findings.length === 0 && (
              <div className="flex h-full min-h-[180px] flex-col items-center justify-center gap-2 text-center">
                <ShieldAlert className="h-8 w-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Start a sweep to surface suspicious listings.</p>
              </div>
            )}
            {findings.map((f) => (
              <div key={f.id} className={cn(
                "rounded-xl border p-3 transition-all",
                f.status === "flagged" && "border-destructive/30 bg-destructive/5",
                f.status === "takedown" && "border-warning/30 bg-warning/5",
                f.status === "converted" && "border-success/30 bg-success/5"
              )}>
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">Unlicensed {f.title} · {f.marketplace}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                      price {f.priceDelta}% vs official · risk {f.risk}/100
                    </p>
                  </div>
                  {f.status === "flagged" ? (
                    <div className="flex shrink-0 gap-1.5">
                      <Button size="sm" variant="outline" onClick={() => act(f.id, "takedown")}
                        className="h-7 border-warning/40 bg-warning/10 px-2 text-[11px] text-warning hover:bg-warning/20">
                        <Gavel className="mr-1 h-3 w-3" /> Takedown
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => act(f.id, "converted")}
                        className="h-7 border-success/40 bg-success/10 px-2 text-[11px] text-success hover:bg-success/20">
                        <Handshake className="mr-1 h-3 w-3" /> License
                      </Button>
                    </div>
                  ) : (
                    <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium",
                      f.status === "takedown" ? "bg-warning/15 text-warning" : "bg-success/15 text-success")}>
                      {f.status === "takedown" ? "C&D dispatched" : "License offer sent"}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Tilt>
    </div>
  );
}

/* ---------- Engine 3: RoyalFin ---------- */

const TERRITORIES: { key: Territory; label: string }[] = [
  { key: "worldwide", label: "Worldwide" }, { key: "na", label: "North America" },
  { key: "eu", label: "Europe" }, { key: "apac", label: "APAC" },
];

function RoyalFinEngine() {
  const [vertical, setVertical] = useState("toys");
  const [sales, setSales] = useState(2_000_000);
  const [advance, setAdvance] = useState(250_000);
  const [deductions, setDeductions] = useState(10);
  const [territory, setTerritory] = useState<Territory>("worldwide");

  const sim = useMemo(
    () => simulateDeal(vertical, { sales, base: "retail", deductions, advance, territory }),
    [vertical, sales, advance, deductions, territory]
  );
  const band = BENCHMARKS[vertical];
  const monthly = sim.royalties.median / 12;
  const stream = useMemo(
    () => Array.from({ length: 12 }, (_, i) => monthly * (0.7 + 0.6 * Math.abs(Math.sin(i * 1.3 + sales % 7)))),
    [monthly, sales]
  );
  const maxStream = Math.max(...stream, 1);
  const recoupPct = advance > 0 ? Math.min(100, Math.round((sim.royalties.median / advance) * 100)) : 100;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <Tilt className="h-full">
        <div className="pg-glass relative h-full overflow-hidden rounded-3xl p-6">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5" />
          <span className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Deal parameters</span>

          <div className="relative mt-4 flex flex-wrap gap-1.5">
            {Object.keys(BENCHMARKS).slice(0, 6).map((k) => (
              <button key={k} onClick={() => setVertical(k)}
                className={cn("rounded-full border px-3 py-1 text-xs capitalize transition-all",
                  vertical === k ? "border-primary bg-primary/15 text-primary" : "border-border bg-background/40 text-muted-foreground hover:border-primary/40")}>
                {k}
              </button>
            ))}
          </div>

          <div className="relative mt-4 flex flex-wrap gap-1.5">
            {TERRITORIES.map((t) => (
              <button key={t.key} onClick={() => setTerritory(t.key)}
                className={cn("flex items-center gap-1 rounded-full border px-3 py-1 text-xs transition-all",
                  territory === t.key ? "border-accent bg-accent/15 text-accent" : "border-border bg-background/40 text-muted-foreground hover:border-accent/40")}>
                <Globe2 className="h-3 w-3" /> {t.label}
              </button>
            ))}
          </div>

          <div className="relative mt-6 space-y-5">
            <div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Annual retail sales</span><span className="font-mono text-primary">{fmt(sales)}</span></div>
              <Slider value={[sales]} onValueChange={([v]) => setSales(v)} min={100_000} max={10_000_000} step={100_000} className="mt-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Advance / minimum guarantee</span><span className="font-mono text-primary">{fmt(advance)}</span></div>
              <Slider value={[advance]} onValueChange={([v]) => setAdvance(v)} min={0} max={1_000_000} step={25_000} className="mt-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Allowed deductions</span><span className="font-mono text-primary">{deductions}%</span></div>
              <Slider value={[deductions]} onValueChange={([v]) => setDeductions(v)} min={0} max={15} step={1} className="mt-2" />
            </div>
          </div>

          <p className="relative mt-5 text-[11px] leading-relaxed text-muted-foreground">
            Rates modeled by LicenseFlow valuation algorithms, calibrated against authoritative global transaction frameworks. Illustrative, not a quote.
          </p>
        </div>
      </Tilt>

      <Tilt className="h-full" max={4}>
        <div className="pg-glass relative flex h-full flex-col overflow-hidden rounded-3xl p-6">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-accent/10 via-transparent to-primary/5" />
          <div className="relative flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Live projection</span>
            <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-primary">
              {sim.band.low}–{sim.band.high}% · median {sim.band.median}%
            </span>
          </div>

          <div className="relative mt-5 grid grid-cols-3 gap-3 text-center">
            {[
              [fmt(sim.royalties.median), "Royalties / yr"],
              [fmt(sim.year1Payout), "Year-1 payout"],
              [sim.recoupMonths > 0 ? `${sim.recoupMonths} mo` : "—", "Advance recoup"],
            ].map(([v, l]) => (
              <div key={l} className="pg-glass-soft rounded-xl p-3">
                <div className="text-lg font-semibold text-primary">{v}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>

          {/* monthly stream */}
          <div className="relative mt-6">
            <div className="flex justify-between text-xs text-muted-foreground"><span>Monthly royalty stream</span><span className="font-mono">{fmt(monthly)}/mo</span></div>
            <div className="mt-2 flex h-24 items-end gap-1.5">
              {stream.map((v, i) => (
                <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-accent/70 transition-all duration-500"
                  style={{ height: `${Math.max(8, (v / maxStream) * 100)}%` }} />
              ))}
            </div>
          </div>

          {/* recoupment */}
          <div className="relative mt-6">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Advance recoupment</span><span>{recoupPct}% of {fmt(advance)}</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div className="h-full bg-gradient-gold transition-all duration-700" style={{ width: `${recoupPct}%` }} />
            </div>
          </div>

          <div className="relative mt-5 rounded-xl border border-border bg-background/50 px-3 py-2 font-mono text-[11px] text-muted-foreground">
            {fmt(sales)} retail × 50% wholesale − {deductions}% deductions = {fmt(sim.netBase)} royalty base
          </div>
        </div>
      </Tilt>
    </div>
  );
}

/* ---------- page ---------- */

const ENGINES = [
  { key: "sla", label: "Smart Licensing", icon: FileSignature, tag: "Draft · collaborate · seal" },
  { key: "defense", label: "Brand Defense", icon: Radar, tag: "Detect · prove · enforce" },
  { key: "royalfin", label: "RoyalFin", icon: Coins, tag: "Model · recoup · pay" },
] as const;

type EngineKey = (typeof ENGINES)[number]["key"];

/** Scroll corridor (px) over which the canvas dissolves from obsidian to ivory. */
const GLIDE_START = 120;
const GLIDE_END = 420;

export default function Experience() {
  const [engine, setEngine] = useState<EngineKey>("sla");
  // null = automatic scroll glide; "light" | "dark" = user's locked choice
  const [manual, setManual] = useState<"light" | "dark" | null>(() => {
    if (typeof window === "undefined") return null;
    const v = localStorage.getItem("pg-theme");
    return v === "light" || v === "dark" ? v : null;
  });
  const [glide, setGlide] = useState(0); // 0 = dark, 1 = light
  useEffect(() => {
    if (manual) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = (window.scrollY - GLIDE_START) / (GLIDE_END - GLIDE_START);
      setGlide(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [manual]);

  // Hysteresis: tokens flip at 60% going down, 40% going up — no strobing near the threshold.
  const [autoLight, setAutoLight] = useState(false);
  useEffect(() => {
    if (glide > 0.6) setAutoLight(true);
    else if (glide < 0.4) setAutoLight(false);
  }, [glide]);

  const light = manual ? manual === "light" : autoLight;
  const lightOpacity = manual ? (light ? 1 : 0) : glide;

  // Keep overscroll / rubber-band area matched to the canvas.
  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.transition = "background-color 700ms cubic-bezier(0.4,0,0.2,1)";
    document.body.style.backgroundColor = light ? "hsl(40 33% 97%)" : "hsl(228 30% 4%)";
    return () => { document.body.style.backgroundColor = prev; };
  }, [light]);

  const toggle = () => {
    const next = light ? "dark" : "light";
    localStorage.setItem("pg-theme", next);
    setManual(next);
  };
  const resetAuto = () => { localStorage.removeItem("pg-theme"); setManual(null); };

  return (
    <div className={cn("playground pg-stage relative min-h-screen", light && "pg-light")}>
      {/* dual-layer canvas: GPU opacity crossfade */}
      <div aria-hidden className="pg-canvas pg-canvas-dark" />
      <div
        aria-hidden
        className={cn("pg-canvas pg-canvas-light", manual && "pg-canvas-fade")}
        style={{ opacity: lightOpacity }}
      />
      <div className="relative z-10">
      {/* header */}
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
          <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="font-display text-lg">LicenseFlow Playground</span>
          </div>
          <div className="flex-1" />
          {manual && (
            <button onClick={resetAuto} className="hidden font-mono text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground sm:inline">
              Auto
            </button>
          )}
          <button
            onClick={toggle}
            aria-label={light ? "Switch to dark obsidian" : "Switch to light ivory"}
            className="pg-glass-soft flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {light ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{light ? "Dark obsidian" : "Light ivory"}</span>
          </button>
          <Link to="/auth">
            <Button size="sm" className="bg-gradient-gold font-semibold text-primary-foreground hover:opacity-90">
              Open the product <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-24">
        {/* hero */}
        <section className="py-14 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent">Interactive playground</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">
            Three engines. <span className="text-gradient-gold">One continuous flow.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
            Every control below is live. Toggle clauses, sweep for counterfeits, model a deal — the same mechanics that power the product.
          </p>
        </section>

        {/* engine selector */}
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
          {ENGINES.map((e) => {
            const active = engine === e.key;
            return (
              <button key={e.key} onClick={() => setEngine(e.key)}
                className={cn(
                  "pg-glass-soft group rounded-2xl p-4 text-left transition-all",
                  active ? "border-primary/50 shadow-glow" : "hover:border-primary/30"
                )}>
                <e.icon className={cn("h-5 w-5", active ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                <p className={cn("mt-2 text-sm font-semibold", active ? "text-foreground" : "text-muted-foreground")}>{e.label}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{e.tag}</p>
              </button>
            );
          })}
        </div>

        {/* active engine */}
        <section className="mt-8">
          {engine === "sla" && <SmartLicensingEngine />}
          {engine === "defense" && <BrandDefenseEngine />}
          {engine === "royalfin" && <RoyalFinEngine />}
        </section>

        {/* footer CTA */}
        <section className="mt-20 text-center">
          <Tilt max={3} className="mx-auto max-w-3xl">
            <div className="pg-glass relative overflow-hidden rounded-3xl p-10">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/10" />
              <h2 className="relative font-display text-3xl sm:text-4xl">Ready to run it for real?</h2>
              <p className="relative mx-auto mt-3 max-w-md text-sm text-muted-foreground">
                Sign your first Smart Licensing Agreement, activate the brand sentry, and watch royalties settle — all in one place.
              </p>
              <div className="relative mt-6 flex flex-wrap justify-center gap-3">
                <Link to="/auth">
                  <Button className="bg-gradient-gold font-semibold text-primary-foreground hover:opacity-90">
                    Start free <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/">
                  <Button variant="outline" className="border-border bg-background/40">Back to overview</Button>
                </Link>
              </div>
            </div>
          </Tilt>
          <p className="mt-8 font-mono text-[11px] text-muted-foreground">LicenseFlow · The operating system for global IP licensing</p>
        </section>
      </main>
      </div>
    </div>
  );
}
