import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Layers, Globe2, Fingerprint, Radar, ArrowRight, Check, Lock, ShieldCheck } from "lucide-react";

const steps = [
  { icon: Layers, t: "Onboard parties & rights", sub: "1 account · every role", d: "Licensors, licensees and agents join with one account and switch roles in a click." },
  { icon: Globe2, t: "Shape the deal", sub: "15-step live builder", d: "Territories, channels, exclusivity and co-branding set in a guided builder — edited together, live." },
  { icon: Fingerprint, t: "Seal it", sub: "SHA-256 · zero fees", d: "Every version is fingerprinted and signed. Tamper-evident, legally familiar, no crypto wallets or fees." },
  { icon: Radar, t: "Let it run itself", sub: "6-hour heartbeat", d: "Milestones, sales and obligations are checked around the clock. Breaches escalate automatically." },
];

function Onboard() {
  const [role, setRole] = useState<"Licensor" | "Licensee">("Licensor");
  return (
    <div className="space-y-3">
      <div className="inline-flex rounded-full border border-border bg-background/70 p-1 text-sm">
        {(["Licensor", "Licensee"] as const).map((r) => (
          <button key={r} onClick={() => setRole(r)} className={`rounded-full px-4 py-1.5 transition-colors ${role === r ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{r}</button>
        ))}
      </div>
      {[["Maison Truffe", "Licensor", "Owns trademark · approves uses"], ["Global Beverage Co.", "Licensee", "Manufactures · reports sales"]].map(([n, r, p]) => (
        <div key={n} className={`flex items-center gap-3 rounded-2xl border p-4 transition-all duration-500 ${role === r ? "border-primary/40 bg-primary/5 shadow-glow" : "border-border bg-background/50 opacity-60"}`}>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-gold font-semibold text-primary-foreground">{n[0]}</span>
          <div className="min-w-0 flex-1"><div className="font-medium">{n}</div><div className="truncate text-xs text-muted-foreground">{p}</div></div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-primary">{r}</span>
        </div>
      ))}
    </div>
  );
}

function Shape() {
  const [on, setOn] = useState<Record<string, boolean>>({ NA: true, EU: true, APAC: false });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {Object.keys(on).map((k) => (
          <button key={k} onClick={() => setOn({ ...on, [k]: !on[k] })} className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${on[k] ? "border-primary/50 bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}>{on[k] ? "✓ " : "+ "}{k}</button>
        ))}
        <span className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-xs text-accent"><Lock className="h-3 w-3" />Exclusive</span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        {[["0–1M", "7%"], ["1–5M", "9%"], ["5M+", "11%"]].map(([b, r]) => (
          <div key={b} className="rounded-xl border border-border bg-background/60 p-3"><div className="font-display text-2xl text-gradient-gold">{r}</div><div className="font-mono text-[11px] text-muted-foreground">{b}</div></div>
        ))}
      </div>
      <div className="font-mono text-xs text-muted-foreground">{Object.values(on).filter(Boolean).length} territories · step 7 of 15 · 2 editors live</div>
    </div>
  );
}

function Seal() {
  const [hash, setHash] = useState("");
  const [n, setN] = useState(1);
  useEffect(() => {
    const data = new TextEncoder().encode(`licenseflow-agreement-v${n}`);
    crypto.subtle?.digest("SHA-256", data).then((b) =>
      setHash(Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join(""))
    );
  }, [n]);
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-primary/30 bg-background/70 p-4">
        <div className="flex items-center gap-2 text-sm font-medium"><ShieldCheck className="h-4 w-4 text-primary" />Version {n} sealed</div>
        <div className="mt-2 break-all font-mono text-[11px] leading-relaxed text-muted-foreground">sha256 · {hash || "computing…"}</div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {["Maison Truffe", "Global Beverage Co."].map((p) => (
          <div key={p} className="flex items-center gap-2 rounded-xl border border-border bg-background/50 p-3 text-xs"><Check className="h-4 w-4 text-primary" /><span className="truncate">{p} signed</span></div>
        ))}
      </div>
      <button onClick={() => setN(n + 1)} className="font-mono text-xs text-primary hover:underline">↻ Edit & re-seal (real Web Crypto)</button>
    </div>
  );
}

function Run() {
  return (
    <div className="flex items-center gap-6">
      <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border border-primary/30 bg-background/60">
        <div className="absolute inset-4 rounded-full border border-border" />
        <div className="absolute inset-10 rounded-full border border-border" />
        <div className="absolute inset-0 animate-spin [animation-duration:4s]" style={{ background: "conic-gradient(from 0deg, hsl(var(--primary) / .35), transparent 25%)" }} />
        <span className="absolute left-[30%] top-[35%] h-2 w-2 animate-pulse rounded-full bg-accent" />
      </div>
      <div className="min-w-0 flex-1 space-y-3 text-sm">
        {[["Sales reports", 92], ["Min. guarantee", 64], ["Approvals", 100]].map(([l, v]) => (
          <div key={l as string}>
            <div className="flex justify-between text-xs"><span>{l}</span><span className="font-mono text-muted-foreground">{v}%</span></div>
            <div className="mt-1 h-1.5 rounded-full bg-secondary"><div className="h-full rounded-full bg-gradient-gold" style={{ width: `${v}%` }} /></div>
          </div>
        ))}
        <div className="font-mono text-[11px] text-muted-foreground">Next check in 02:41:19</div>
      </div>
    </div>
  );
}

const artifacts = [Onboard, Shape, Seal, Run];

export function HowItWorksSection() {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.15 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const S = steps[step];
  const Artifact = artifacts[step];

  return (
    <div ref={ref} className={`mt-14 grid gap-8 transition-all duration-700 lg:grid-cols-[1fr_1.25fr] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
      <div className="relative">
        <div aria-hidden className="absolute bottom-8 left-[2.15rem] top-8 w-px border-l border-dashed border-border" />
        <div role="tablist" aria-label="How it works steps" className="relative space-y-3">
          {steps.map((s, i) => {
            const on = step === i;
            return (
              <button key={s.t} role="tab" aria-selected={on} onClick={() => setStep(i)}
                className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${on ? "border-primary/50 bg-card shadow-glow" : "border-border bg-card/40 hover:border-primary/30"}`}>
                <span className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border font-mono text-xs transition-colors ${i <= step ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground"}`}>0{i + 1}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-medium">{s.t}</span>
                  <span className={`block font-mono text-xs ${on ? "text-primary" : "text-muted-foreground"}`}>{s.sub}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-border bg-card/70 p-8 backdrop-blur md:p-10">
        <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <div key={step} className="relative animate-fade-in">
          <div className="flex items-center gap-3">
            <S.icon className="h-8 w-8 text-accent" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Step 0{step + 1} / 04</span>
          </div>
          <h3 className="mt-5 font-display text-4xl">{S.t}</h3>
          <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{S.d}</p>
          <div className="mt-8"><Artifact /></div>
        </div>
        <div className="relative mt-8 flex gap-2">
          {steps.map((_, i) => <span key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? "bg-gradient-gold" : "bg-secondary"}`} />)}
        </div>
        <div className="relative mt-6 flex items-center justify-between gap-4 text-sm">
          <button onClick={() => setStep((step + 1) % 4)} className="font-medium text-primary hover:underline">{step < 3 ? "Next step →" : "Start over ↺"}</button>
          <Link to="/experience" className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground">Try it in the Playground <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  );
}
