import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ShieldCheck, Lock, Unlock, FileSignature, Radar, LineChart,
  Sparkles, Fingerprint, Globe2, Trophy, BookOpen, Cpu, Film, BadgeCheck, Sun, Moon, X,
} from "lucide-react";

type Asset = {
  id: string;
  kind: string;
  name: string;
  detail: string;
  icon: typeof Trophy;
  territories: string[];
  split: { licensor: number; licensee: number };
  rate: string;
  radar: { status: "Clear" | "Watch" | "Alert"; flags: number };
  angle: number;
};

// Sample assets for illustration only.
const ASSETS: Asset[] = [
  { id: "tm", kind: "Trademark", name: "Apex Motorsport", detail: "Nice classes 09 · 12 · 25 · 28", icon: BadgeCheck, territories: ["US", "EU", "UK", "JP"], split: { licensor: 62, licensee: 38 }, rate: "9% net wholesale", radar: { status: "Watch", flags: 3 }, angle: -150 },
  { id: "ch", kind: "Character IP", name: "Aether Chronicles", detail: "Merchandising & streaming", icon: Film, territories: ["Global"], split: { licensor: 70, licensee: 30 }, rate: "12% + MG $250k", radar: { status: "Alert", flags: 7 }, angle: -90 },
  { id: "pt", kind: "Patent", name: "NeuralSync Acoustic", detail: "14 claims · 38 territories", icon: Cpu, territories: ["US", "EU", "CN", "KR"], split: { licensor: 55, licensee: 45 }, rate: "3.5% per unit", radar: { status: "Clear", flags: 0 }, angle: -30 },
  { id: "md", kind: "Publishing", name: "The Obsidian Codex", detail: "Translation · audio · film option", icon: BookOpen, territories: ["EU", "LATAM", "APAC"], split: { licensor: 65, licensee: 35 }, rate: "10% list price", radar: { status: "Clear", flags: 1 }, angle: 30 },
  { id: "sp", kind: "Sports Rights", name: "Global Sail Grand Prix", detail: "Broadcast & co-branded apparel", icon: Trophy, territories: ["Global"], split: { licensor: 58, licensee: 42 }, rate: "14% + revenue share", radar: { status: "Watch", flags: 2 }, angle: 90 },
];

const EXITS = [
  { title: "License", copy: "Draft and sign in the 15-step Smart Licensing builder.", to: "/sla/multi-token", icon: FileSignature },
  { title: "Protect", copy: "Scan marketplaces and act on counterfeit listings.", to: "/brand-protection", icon: Radar },
  { title: "Yield", copy: "Model royalties, recoupment and payouts in RoyalFin.", to: "/royalfin/analytics", icon: LineChart },
];

async function sha256(text: string) {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return (h >>> 0).toString(16).padStart(8, "0").repeat(8);
  }
}

type Phase = "closed" | "unlocking" | "open";

export default function Studio() {
  const [light, setLight] = useState(() => (typeof window === "undefined" ? true : localStorage.getItem("st-theme") !== "dark"));
  const [phase, setPhase] = useState<Phase>("closed");
  const [selected, setSelected] = useState<Asset | null>(null);
  const [hashes, setHashes] = useState<Record<string, string>>({});
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const sceneRef = useRef<HTMLDivElement>(null);
  const vaultSection = useRef<HTMLElement>(null);

  useEffect(() => { localStorage.setItem("st-theme", light ? "light" : "dark"); }, [light]);
  useEffect(() => { document.title = "Studio — The IP Asset Vault · LicenseFlow"; }, []);

  useEffect(() => {
    ASSETS.forEach(async (a) => {
      const h = await sha256(JSON.stringify(a));
      setHashes((p) => ({ ...p, [a.id]: h }));
    });
  }, []);

  // Scroll continues the reveal after the visitor starts it
  useEffect(() => {
    const onScroll = () => { if (phase === "closed" && window.scrollY > 140) unlock(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  });

  const unlock = () => {
    if (phase !== "closed") return;
    setPhase("unlocking");
    setTimeout(() => setPhase("open"), 1500);
  };
  const reseal = () => { setSelected(null); setPhase("closed"); };

  const onMove = (e: React.MouseEvent) => {
    const r = sceneRef.current?.getBoundingClientRect();
    if (!r) return;
    setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -14, y: ((e.clientX - r.left) / r.width - 0.5) * 18 });
  };

  const open = phase !== "closed";
  const revealed = phase === "open";
  const totalFlags = useMemo(() => ASSETS.reduce((s, a) => s + a.radar.flags, 0), []);

  return (
    <div className={`playground pg-ambient min-h-screen overflow-x-hidden transition-colors duration-500 ${light ? "pg-light" : ""}`}>
      {/* Header */}
      <header className="sticky top-0 z-40 pg-glass-soft">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <Link to="/" className="font-display text-2xl">LicenseFlow <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">/ studio</span></Link>
          <div className="flex items-center gap-2">
            <Link to="/experience" className="hidden rounded-full px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground sm:block">Playground</Link>
            <button onClick={() => setLight((v) => !v)} aria-label={light ? "Switch to dark obsidian" : "Switch to light ivory"}
              className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm hover:bg-secondary">
              {light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              <span className="hidden sm:inline">{light ? "Dark obsidian" : "Light ivory"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Act I–III: the vault */}
      <section ref={vaultSection} className="relative mx-auto grid min-h-[calc(100vh-56px)] max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative z-10">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            {phase === "closed" ? "Act I — Sealed" : phase === "unlocking" ? "Act II — Unlocking" : "Act III — Revealed"}
          </p>
          <h1 className="font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.95]">
            Every right you own,<br />
            <em className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-gold)" }}>sealed in one vault.</em>
          </h1>
          <p className="mt-6 max-w-md text-muted-foreground">
            Trademarks, characters, patents, publishing and sports rights — verified, protected and earning, from a single command center.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {phase === "closed" ? (
              <button onClick={unlock} className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.03]">
                <Unlock className="h-4 w-4" /> Enter the Vault <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            ) : (
              <button onClick={reseal} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm hover:bg-secondary">
                <Lock className="h-4 w-4" /> Reseal vault
              </button>
            )}
            <span className="font-mono text-xs text-muted-foreground">{phase === "closed" ? "or scroll to begin" : `${ASSETS.length} assets · ${totalFlags} open flags`}</span>
          </div>
        </div>

        {/* 3D scene */}
        <div ref={sceneRef} onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="st-scene relative mx-auto aspect-square w-full max-w-[600px]">
          <div className="st-3d absolute inset-0 transition-transform duration-300 ease-out"
            style={{ transform: `rotateX(${tilt.x + 14}deg) rotateY(${tilt.y}deg)` }}>
            {/* glow */}
            <div className="st-glow-pulse absolute inset-[18%] rounded-full blur-3xl"
              style={{ background: open ? "radial-gradient(circle, hsl(var(--success) / 0.35), hsl(var(--primary) / 0.2) 50%, transparent 70%)" : "radial-gradient(circle, hsl(var(--primary-glow) / 0.35), hsl(var(--primary) / 0.15) 55%, transparent 70%)" }} />

            {/* concentric rings */}
            {[0, 1, 2, 3].map((i) => {
              const inset = 6 + i * 11;
              const spread = open ? (3 - i) * 26 + 20 : 0;
              return (
                <div key={i} className="absolute" style={{ inset: `${inset}%`, transformStyle: "preserve-3d" }}>
                  <div className={`st-ring ${i === 0 ? "st-ring-dash st-spin" : ""} ${i === 2 ? "st-spin-rev" : ""}`}
                    style={{ transform: `translateZ(${i * 18 + (open ? spread : 0)}px) scale(${open ? 1 + (3 - i) * 0.05 : 1})`, opacity: open && i === 0 ? 0.5 : 1 }}>
                    {i === 1 && Array.from({ length: 24 }).map((_, t) => (
                      <span key={t} className="absolute left-1/2 top-0 h-2 w-px bg-foreground/25" style={{ transform: `rotate(${t * 15}deg)`, transformOrigin: "0 calc(var(--r, 1) * 50%)" }} />
                    ))}
                  </div>
                </div>
              );
            })}

            {/* central seal */}
            <div className="absolute inset-[39%] flex items-center justify-center" style={{ transform: `translateZ(${open ? 150 : 80}px)`, transition: "transform 1.6s cubic-bezier(0.22,1,0.36,1)" }}>
              <div className={`pg-glass flex h-full w-full flex-col items-center justify-center rounded-full text-center transition-all duration-700 ${open ? "ring-2 ring-success/60" : "ring-1 ring-primary/30"}`}>
                {open ? <ShieldCheck className="h-7 w-7 text-success" /> : <Lock className="h-7 w-7 text-primary" />}
                <span className={`mt-1 font-mono text-[10px] uppercase tracking-widest ${open ? "text-success" : "text-muted-foreground"}`}>
                  {open ? "Verified" : "Locked"}
                </span>
                <span className="font-mono text-[8px] text-muted-foreground">SHA-256</span>
              </div>
            </div>

            {/* assets */}
            {ASSETS.map((a, idx) => {
              const rad = (a.angle * Math.PI) / 180;
              const r = 44;
              const x = revealed ? Math.cos(rad) * r : 0;
              const y = revealed ? Math.sin(rad) * r * 0.85 + 6 : 0;
              const Icon = a.icon;
              return (
                <button key={a.id} onClick={() => revealed && setSelected(a)} disabled={!revealed}
                  aria-label={`Inspect ${a.name}`}
                  className="st-asset absolute left-1/2 top-1/2 w-[clamp(120px,26%,160px)] text-left"
                  style={{
                    transform: `translate(-50%, -50%) translate(${x}%, ${y}%) translate3d(${x * 2.2}px, ${y * 2.2}px, ${revealed ? 190 : 40}px) scale(${revealed ? 1 : 0.4})`,
                    opacity: revealed ? 1 : 0,
                    transitionDelay: revealed ? `${idx * 110}ms` : "0ms",
                  }}>
                  <div className={`st-float pg-glass rounded-2xl p-3 transition-shadow hover:shadow-[var(--shadow-glow)] ${selected?.id === a.id ? "ring-2 ring-primary" : ""}`} style={{ animationDelay: `${idx * 0.6}s` }}>
                    <div className="flex items-center justify-between">
                      <Icon className="h-4 w-4 text-primary" />
                      <span className={`h-1.5 w-1.5 rounded-full ${a.radar.status === "Alert" ? "bg-destructive" : a.radar.status === "Watch" ? "bg-warning" : "bg-success"}`} />
                    </div>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{a.kind}</p>
                    <p className="text-sm font-semibold leading-tight">{a.name}</p>
                  </div>
                </button>
              );
            })}
          </div>
          {revealed && !selected && (
            <p className="absolute -bottom-2 left-0 right-0 text-center font-mono text-xs text-muted-foreground">Select an asset to inspect it</p>
          )}
        </div>
      </section>

      {/* Inspect panel */}
      {selected && (
        <div className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl sm:inset-x-6" role="dialog" aria-label={`${selected.name} details`}>
          <div className="pg-glass rounded-3xl p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{selected.kind} · {selected.detail}</p>
                <h2 className="font-display text-3xl">{selected.name}</h2>
              </div>
              <button onClick={() => setSelected(null)} aria-label="Close" className="rounded-full p-2 hover:bg-secondary"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              <div className="pg-glass-soft rounded-2xl p-3">
                <p className="flex items-center gap-1 text-xs text-muted-foreground"><Globe2 className="h-3 w-3" />Territories</p>
                <p className="mt-1 text-sm font-medium">{selected.territories.join(" · ")}</p>
              </div>
              <div className="pg-glass-soft rounded-2xl p-3">
                <p className="text-xs text-muted-foreground">Royalty split</p>
                <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-muted">
                  <div className="bg-primary" style={{ width: `${selected.split.licensor}%` }} />
                  <div className="bg-accent" style={{ width: `${selected.split.licensee}%` }} />
                </div>
                <p className="mt-1 font-mono text-[11px]">{selected.split.licensor}/{selected.split.licensee} · {selected.rate}</p>
              </div>
              <div className="pg-glass-soft rounded-2xl p-3">
                <p className="flex items-center gap-1 text-xs text-muted-foreground"><Radar className="h-3 w-3" />Infringement radar</p>
                <p className={`mt-1 text-sm font-medium ${selected.radar.status === "Alert" ? "text-destructive" : selected.radar.status === "Watch" ? "text-warning" : "text-success"}`}>
                  {selected.radar.status} · {selected.radar.flags} flags
                </p>
              </div>
              <div className="pg-glass-soft min-w-0 rounded-2xl p-3">
                <p className="flex items-center gap-1 text-xs text-muted-foreground"><Fingerprint className="h-3 w-3" />Fingerprint</p>
                <p className="mt-1 truncate font-mono text-[11px]" title={hashes[selected.id]}>{hashes[selected.id] ?? "…"}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {EXITS.map((e) => (
                <Link key={e.to} to={e.to} className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm hover:bg-secondary">
                  <e.icon className="h-4 w-4 text-primary" />{e.title}
                </Link>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-muted-foreground">Sample asset for illustration. The fingerprint is a real SHA-256 of this asset's record.</p>
          </div>
        </div>
      )}

      {/* Command exits */}
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-10">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">Command</p>
        <h2 className="mb-8 font-display text-[clamp(2rem,4vw,3.4rem)] leading-tight">One vault. Three ways to put it to work.</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {EXITS.map((e) => (
            <Link key={e.to} to={e.to} className="group pg-glass rounded-3xl p-6 transition-transform hover:-translate-y-1">
              <e.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-6 font-display text-3xl">{e.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{e.copy}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm text-primary">Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
        <p className="mt-10 flex items-center gap-2 text-xs text-muted-foreground"><Sparkles className="h-3 w-3" />No blockchain. Verification uses SHA-256 fingerprints computed in your browser.</p>
      </section>
    </div>
  );
}
