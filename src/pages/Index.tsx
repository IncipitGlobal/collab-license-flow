import { useEffect, useMemo, useRef, useState } from "react";
import { simulateDeal, type Territory } from "@/lib/dealBenchmarks";
import { BrandAuditSection } from "@/components/landing/BrandAuditSection";
import { Link } from "react-router-dom";
import {
  ArrowRight, ShieldCheck, Brain, Coins, Globe2, FileSignature, Radar, Sparkles,
  Building2, UserRound, Clapperboard, Radio, Trophy, Blocks, Car, BookOpen, Plane, Scale, Briefcase,
  Check, X, Fingerprint, Layers, Gauge, UtensilsCrossed, Ticket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import heroImg from "@/assets/landing-hero.jpg";
import breakCulture from "@/assets/landing-break-culture.jpg";
import breakRetail from "@/assets/landing-break-retail.jpg";

/* ---------- reveal on scroll ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".landing .reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const fmt = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}M` : n >= 1000 ? `$${Math.round(n / 1000)}k` : `$${Math.round(n)}`;

/* ---------- data ---------- */
const verticals = [
  { key: "brands", label: "Brands", icon: Building2, deal: "Global brand extension & co-branding", model: "Min. guarantee + 7% gross", rule: "Territory leakage & counterfeit alerts", rate: 7 },
  { key: "creators", label: "Creators", icon: UserRound, deal: "Likeness, merch & digital drops", model: "15% net, instant splits", rule: "Approval of every product use", rate: 15 },
  { key: "entertainment", label: "Entertainment", icon: Clapperboard, deal: "Franchise character licensing", model: "Advance + 9% gross, tiered", rule: "Exclusivity windows enforced", rate: 9 },
  { key: "media", label: "Media", icon: Radio, deal: "Syndication & catalog distribution", model: "Volume-tiered micro-royalties", rule: "Territorial lockouts monitored", rate: 6 },
  { key: "sports", label: "Sports Teams", icon: Trophy, deal: "Merchandising, NIL & sponsors", model: "12% gross + season bonus", rule: "Sales compliance every 6h", rate: 12 },
  { key: "toys", label: "Toys", icon: Blocks, deal: "Master toy license & production runs", model: "$1M advance, 8% recoup", rule: "Factory & quality audit trail", rate: 8 },
  { key: "automotive", label: "Automotive", icon: Car, deal: "Livery, design patents & in-car IP", model: "Milestone + 4% tiered", rule: "Cross-border patent milestones", rate: 4 },
  { key: "publishing", label: "Publishing", icon: BookOpen, deal: "Translation, audio & reprint rights", model: "10% net, auto statements", rule: "Edition & language scope", rate: 10 },
  { key: "tourism", label: "Tourism", icon: Plane, deal: "Branded experiences & destinations", model: "Revenue share per venue", rule: "Venue rights per territory", rate: 11 },
  { key: "law", label: "Law Firms", icon: Scale, deal: "Clause governance for clients", model: "Portfolio-wide audit fees", rule: "Tamper-proof signed records", rate: 5 },
  { key: "business", label: "Businesses", icon: Briefcase, deal: "Software, patents & B2B licensing", model: "Seat-based + 6% usage", rule: "Breach detection & escalation", rate: 6 },
  { key: "food", label: "Food & Beverage", icon: UtensilsCrossed, deal: "Co-branded CPG & grocery lines", model: "MG + 5% net wholesale", rule: "Quality & regulatory audit trail", rate: 5 },
  { key: "events", label: "Events", icon: Ticket, deal: "Touring exhibitions & live experiences", model: "Deposit + 12% gate + merch split", rule: "City exclusivity radius enforced", rate: 12 },
];


const archetypes: Record<string, { title: string; sub: string; stats: [string, string][]; recoup: number }> = {
  brands: { title: "Aurora Atelier × Nordic Apparel", sub: "Brand extension · EU27 + UK", stats: [["7%", "Gross royalty"], ["$350k", "MG / yr"], ["48 mo", "Term"]], recoup: 64 },
  creators: { title: "@MayaDraws × Pop Capsule Co.", sub: "Creator merch drop · Worldwide", stats: [["15%", "Net margin"], ["Instant", "Split"], ["12 mo", "Term"]], recoup: 100 },
  entertainment: { title: "Starfall Saga × Odyssey Parks", sub: "Franchise character license · NA + APAC", stats: [["10%", "Net receipts"], ["$2.5M", "Advance"], ["60 mo", "Term"]], recoup: 41 },
  media: { title: "Wavelength Archive × StreamOne", sub: "Catalog syndication · Global", stats: [["6%", "Per 10k streams"], ["Tiered", "Volume"], ["24 mo", "Term"]], recoup: 88 },
  sports: { title: "Madrid Comets × Kinetic Wear", sub: "Merchandising & NIL · EU + NA", stats: [["12%", "Gross"], ["+2.5%", "Title bonus"], ["36 mo", "Term"]], recoup: 72 },
  toys: { title: "Neon Samurai × Global Toys", sub: "Master toy license · 4 territories", stats: [["8.5%", "Gross royalty"], ["$1.0M", "Advance"], ["36 mo", "Term"]], recoup: 78 },
  automotive: { title: "Velocity Design × Kaido Motors", sub: "Livery & design patents · Japan ↔ US", stats: [["4%", "Tiered"], ["3", "Milestones"], ["72 mo", "Term"]], recoup: 55 },
  publishing: { title: "Le Jardin Noir × Seoul Books", sub: "Translation & audio rights · APAC", stats: [["10%", "Net"], ["$75k", "Per language"], ["84 mo", "Term"]], recoup: 69 },
  tourism: { title: "Atlantis Lore × Dune Resorts", sub: "Branded experience · Middle East", stats: [["8%", "Venue spend"], ["Quarterly", "Statements"], ["120 mo", "Term"]], recoup: 47 },
  law: { title: "Harlow & Reyes LLP · Client portfolio", sub: "Clause governance · 38 agreements", stats: [["5%", "Audit share"], ["38", "Contracts"], ["Ongoing", "Term"]], recoup: 92 },
  business: { title: "Quanta SDK × FinCore Bank", sub: "Software & patent license · Global", stats: [["6%", "Per seat"], ["$120k", "MG"], ["36 mo", "Term"]], recoup: 83 },
  food: { title: "Maison Truffe × Global Beverage Co.", sub: "Co-branded artisanal line · NA + EU", stats: [["5%", "Net wholesale"], ["$200k", "MG / yr"], ["36 mo", "Term"]], recoup: 58 },
  events: { title: "Mythos Arena × Global Venues Group", sub: "Touring immersive exhibition · 6 cities", stats: [["12%", "Gate"], ["$750k", "Deposit"], ["24 mo", "Term"]], recoup: 66 },
};

const territories: { key: Territory; label: string }[] = [
  { key: "worldwide", label: "Worldwide" }, { key: "na", label: "North America" }, { key: "eu", label: "Europe" }, { key: "apac", label: "APAC" },
];

const ticker = [
  "Automotive livery · Tokyo ↔ Detroit · 6.2% gross · Verified",
  "Master toy license · Los Angeles ↔ Shenzhen · $1.2M advance recouped",
  "Sports NIL merchandising · Madrid ↔ New York · Live stream",
  "Publishing translation rights · Paris ↔ Seoul · 10% net",
  "Creator capsule drop · Lagos ↔ London · Instant split",
  "Theme-park experience · Orlando ↔ Dubai · Venue share",
];

/* ---------- hero card with tilt ---------- */
function DealCard({ vkey }: { vkey: string }) {
  const a = archetypes[vkey] ?? archetypes.toys;
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ x: 0, y: 0 });
  const [earned, setEarned] = useState(1_284_330);
  useEffect(() => {
    const id = setInterval(() => setEarned((v) => v + Math.round(Math.random() * 420)), 900);
    return () => clearInterval(id);
  }, []);
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setT({ x: ((e.clientY - r.top) / r.height - 0.5) * -14, y: ((e.clientX - r.left) / r.width - 0.5) * 18 });
      }}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
      className="animate-float-slow [perspective:1200px]"
    >
      <div
        className="relative rounded-3xl border border-border bg-card/80 p-6 shadow-glow backdrop-blur-xl transition-transform duration-200 ease-out"
        style={{ transform: `rotateX(${t.x}deg) rotateY(${t.y}deg)` }}
      >
        <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/15 via-transparent to-accent/10" />
        <div className="relative flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Smart License · SLA-7741</span>
          <span className="flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[11px] text-accent">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" /> Live
          </span>
        </div>
        <h3 className="relative mt-5 font-display text-3xl leading-tight">{a.title}</h3>
        <p className="relative mt-1 text-sm text-muted-foreground">{a.sub}</p>
        <div className="relative mt-6 grid grid-cols-3 gap-3 text-center">
          {a.stats.map(([v, l]) => (
            <div key={l} className="rounded-xl border border-border bg-background/50 p-3">
              <div className="text-lg font-semibold text-primary">{v}</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
        <div className="relative mt-6">
          <div className="flex justify-between text-xs text-muted-foreground"><span>Royalties earned</span><span>Recoupment {a.recoup}%</span></div>
          <div className="mt-1 font-mono text-2xl tabular-nums">${earned.toLocaleString()}</div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary"><div className="h-full bg-gradient-gold transition-all duration-700" style={{ width: `${a.recoup}%` }} /></div>
        </div>
        <div className="relative mt-6 flex items-center gap-2 rounded-xl border border-border bg-background/60 px-3 py-2">
          <Fingerprint className="h-4 w-4 text-primary" />
          <span className="truncate font-mono text-[11px] text-muted-foreground">sha256 · 9f2c…e81a · sealed by both parties</span>
        </div>
      </div>
    </div>
  );
}

function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-primary">
      <span>{n}</span><span className="h-px w-10 bg-primary/50" /><span className="text-muted-foreground">{children}</span>
    </div>
  );
}

/* ---------- page ---------- */
export default function Index() {
  useReveal();
  const [active, setActive] = useState(verticals[5]);
  const [step, setStep] = useState(0);
  const [sales, setSales] = useState([2_000_000]);
  const [base, setBase] = useState<"wholesale" | "retail">("retail");
  const [deductions, setDeductions] = useState([10]);
  const [advance, setAdvance] = useState([100_000]);
  const [territory, setTerritory] = useState<Territory>("worldwide");
  const sim = useMemo(
    () => simulateDeal(active.key, { sales: sales[0], base, deductions: deductions[0], advance: advance[0], territory }),
    [sales, base, deductions, advance, active, territory]
  );

  const steps = [
    { icon: Layers, t: "Onboard parties & rights", d: "Licensors, licensees and agents join with one account and switch roles in a click." },
    { icon: Globe2, t: "Shape the deal", d: "Territories, channels, exclusivity and co-branding set in a guided 15-step builder — edited together, live." },
    { icon: Fingerprint, t: "Seal it", d: "Every version is fingerprinted and signed. Tamper-evident, legally familiar, no crypto wallets or fees." },
    { icon: Radar, t: "Let it run itself", d: "Milestones, sales and obligations are checked around the clock. Breaches escalate automatically." },
  ];

  return (
    <div className="landing landing-grain min-h-screen overflow-x-hidden">
      {/* nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-gold text-primary-foreground"><Sparkles className="h-4 w-4" /></span>
            <span className="text-lg font-semibold tracking-tight">LicenseFlow</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#problem" className="hover:text-foreground">Problem</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <a href="#ai" className="hover:text-foreground">AI</a>
            <a href="#verticals" className="hover:text-foreground">Industries</a>
            <a href="#audit" className="hover:text-foreground">Free brand audit</a>
            <Link to="/experience" className="text-primary hover:text-primary/80">Playground</Link>
            <Link to="/studio" className="text-primary hover:text-primary/80">Studio</Link>
          </nav>
          <Button asChild size="sm" className="rounded-full"><Link to="/dashboard">Launch console</Link></Button>
        </div>
      </header>

      {/* 1 hero */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40">
        <img src={heroImg} alt="Sunlit design gallery with iconic products displayed in glass vitrines" width={1920} height={1088} className="landing-kenburns absolute inset-0 h-full w-full object-cover" />
        <div className="landing-hero-fade absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="animate-fade-in">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> The operating system for global IP
            </div>
            <h1 className="font-display text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.95]">
              Turn intellectual property into <em className="text-gradient-gold">living, self-running</em> deals.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Negotiate, seal and monitor licensing agreements across every industry and territory — with royalties tracked in real time and AI advising every decision.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full px-7 shadow-glow">
                <Link to="/dashboard">Launch console <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-border bg-transparent px-7 hover:bg-secondary">
                <a href="#sandbox">Simulate a deal</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-primary/50 bg-transparent px-7 hover:bg-secondary">
                <a href="#audit">Free brand audit</a>
              </Button>
            </div>
          </div>
          <div key={active.key} className="animate-fade-in"><DealCard vkey={active.key} /></div>
        </div>
        {/* ticker */}
        <div className="relative mt-24 overflow-hidden border-y border-border/60 py-4">
          <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-mono text-xs text-muted-foreground">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i} className="flex items-center gap-3"><span className="h-1 w-1 rounded-full bg-primary" />{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 2 problem */}
      <section id="problem" className="relative mx-auto max-w-7xl px-6 py-28">
        <div aria-hidden className="problem-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/10 blur-3xl" />
        <div className="reveal">
          <SectionLabel n="01">The problem</SectionLabel>
          <h2 className="max-w-3xl font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-tight">
            A <span className="text-gradient-gold problem-shimmer">$300B+</span> licensing market still runs on email, PDFs and trust.
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="reveal rounded-3xl border border-border bg-card/50 p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-6 text-sm uppercase tracking-widest text-muted-foreground">Yesterday</div>
            {["Months of redlines over Word documents", "Quarterly royalty PDFs nobody can verify", "Breaches discovered a year too late", "Every industry, a different broker chain"].map((t, i) => (
              <div key={t} className="problem-row group flex items-start gap-3 rounded-lg border-t border-border py-4 text-muted-foreground transition-all duration-300 hover:bg-background/40 hover:pl-2" style={{ animationDelay: `${i * 120}ms` }}><X className="mt-0.5 h-4 w-4 shrink-0 text-destructive transition-transform duration-300 group-hover:rotate-90" /><span className="transition-all group-hover:line-through group-hover:decoration-destructive/40">{t}</span></div>
            ))}
          </div>
          <div className="reveal problem-glow-card rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent p-8 shadow-glow transition-all duration-500 hover:-translate-y-1">
            <div className="mb-6 text-sm uppercase tracking-widest text-primary">With LicenseFlow</div>
            {["Agreements drafted together, live, in days", "Royalties calculated and visible in real time", "Compliance checked automatically, every 6 hours", "One platform for every vertical and territory"].map((t, i) => (
              <div key={t} className="problem-row group flex items-start gap-3 rounded-lg border-t border-border py-4 transition-all duration-300 hover:bg-background/40 hover:pl-2" style={{ animationDelay: `${i * 120 + 200}ms` }}><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:scale-125" />{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 solution bento */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="reveal">
          <SectionLabel n="02">The solution</SectionLabel>
          <h2 className="max-w-3xl font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-tight">Three engines. One continuous flow — from handshake to yield.</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { icon: FileSignature, t: "Smart Licensing", d: "Collaborative agreement builder with live editing, field locking, comments, versions and digital signatures.", big: true },
            { icon: Coins, t: "RoyalFin", d: "Tiered rates, net/gross splits, guarantees, advances and recoupment — with full version history and statements." },
            { icon: Gauge, t: "IP Yield Hub", d: "Discover assets in the marketplace, value them in a sandbox and forecast their yield before you sign." },
          ].map(({ icon: I, t, d, big }) => (
            <div key={t} className={`reveal group rounded-3xl border border-border bg-card/50 p-8 transition-colors hover:border-primary/40 ${big ? "md:row-span-2 md:flex md:flex-col md:justify-between" : ""}`}>
              <I className="h-8 w-8 text-primary" />
              <div>
                <h3 className="mt-8 font-display text-3xl">{t}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{d}</p>
              </div>
            </div>
          ))}
          <div className="reveal rounded-3xl border border-border bg-card/50 p-8 md:col-span-2">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[["15", "guided agreement steps"], ["6h", "compliance heartbeat"], ["30s", "live field locks"], ["0", "blockchain fees"]].map(([v, l]) => (
                <div key={l}><div className="font-display text-5xl text-gradient-gold">{v}</div><div className="mt-1 text-sm text-muted-foreground">{l}</div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 how */}
      <section id="how" className="mx-auto max-w-7xl px-6 py-28">
        <div className="reveal">
          <SectionLabel n="03">How it works</SectionLabel>
          <h2 className="max-w-3xl font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-tight">An agreement that keeps working after the signature.</h2>
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-3">
            {steps.map((s, i) => (
              <button key={s.t} onClick={() => setStep(i)}
                className={`reveal flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition-all ${step === i ? "border-primary/50 bg-primary/10" : "border-border bg-card/40 hover:border-primary/30"}`}>
                <span className={`font-mono text-sm ${step === i ? "text-primary" : "text-muted-foreground"}`}>0{i + 1}</span>
                <span className="text-lg font-medium">{s.t}</span>
              </button>
            ))}
          </div>
          <div key={step} className="reveal is-visible relative animate-fade-in overflow-hidden rounded-3xl border border-border bg-card/60 p-10">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
            {(() => { const I = steps[step].icon; return <I className="relative h-12 w-12 text-accent" />; })()}
            <h3 className="relative mt-8 font-display text-4xl">{steps[step].t}</h3>
            <p className="relative mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">{steps[step].d}</p>
            <div className="relative mt-10 flex gap-2">
              {steps.map((_, i) => <span key={i} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-gradient-gold" : "bg-secondary"}`} />)}
            </div>
          </div>
        </div>
      </section>

      {/* 5 AI */}
      <section id="ai" className="relative py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="reveal">
            <SectionLabel n="04">AI & language models</SectionLabel>
            <h2 className="max-w-3xl font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-tight">An AI deal desk that reads the market — and explains itself.</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: Brain, t: "AI Project Advisor", d: "Choose between leading language models to review deals against live industry benchmarks gathered from the web. Rate every recommendation; it learns." },
              { icon: Sparkles, t: "Scenario narratives", d: "Stress-test royalty rates over years. The AI turns projections into a short, scannable brief with deltas, risks and confidence." },
              { icon: BookOpen, t: "IP knowledge search", d: "Ask in plain language across clauses, guidelines and industry knowledge — get cited, contextual answers." },
            ].map(({ icon: I, t, d }) => (
              <div key={t} className="reveal rounded-3xl border border-border bg-card/60 p-8 backdrop-blur">
                <div className="grid h-12 w-12 place-items-center rounded-xl border border-accent/30 bg-accent/10"><I className="h-6 w-6 text-accent" /></div>
                <h3 className="mt-6 text-xl font-semibold">{t}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <div className="reveal mt-6 rounded-3xl border border-border bg-background/70 p-6 font-mono text-sm">
            <div className="text-muted-foreground">› advisor.analyze("Master toy license · EU + APAC")</div>
            <div className="mt-3 text-foreground">Benchmark gross royalty for licensed toys: <span className="text-primary">7–10%</span>. Proposed 8.5% sits in the upper-middle band.</div>
            <div className="mt-1 text-foreground">Advance recoups in <span className="text-primary">~19 months</span> at forecast volume. Risk: APAC exclusivity window is long.</div>
            <div className="mt-1 text-accent">Confidence: high · 3 sources</div>
          </div>
        </div>
      </section>

      {/* 6 uniqueness */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="reveal">
          <SectionLabel n="05">Why it's different</SectionLabel>
          <h2 className="max-w-3xl font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-tight">Built for how IP is actually licensed — worldwide.</h2>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2">
          {[
            { icon: ShieldCheck, t: "Proof without blockchain", d: "Cryptographic fingerprints and signatures legal teams already accept. No tokens, wallets or gas fees." },
            { icon: UserRound, t: "One account, every role", d: "Be licensor on one deal and licensee on the next — switch instantly, keep one identity." },
            { icon: Radar, t: "Breaches resolve themselves", d: "Minor, material and critical breaches follow approval chains and escalate on their own." },
            { icon: Gauge, t: "Simulate before you sign", d: "Model years of revenue under every rate change before a single signature." },
          ].map(({ icon: I, t, d }) => (
            <div key={t} className="reveal diff-card group relative overflow-hidden bg-background p-10 transition-colors duration-500 hover:bg-card/60">
              <span aria-hidden className="diff-sheen pointer-events-none absolute inset-0" />
              <span aria-hidden className="absolute left-0 top-0 h-px w-0 bg-gradient-to-r from-primary to-accent transition-all duration-700 group-hover:w-full" />
              <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/5 transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg] group-hover:border-primary/50 group-hover:shadow-glow">
                <I className="diff-icon h-6 w-6 text-primary" />
              </div>
              <h3 className="relative mt-6 font-display text-3xl transition-transform duration-500 group-hover:translate-x-1">{t}</h3>
              <p className="relative mt-3 max-w-md leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* full-bleed cinematic break */}
      <section aria-label="Licensed products in the world" className="relative h-[70vh] min-h-[420px] overflow-hidden">
        <img src={breakRetail} alt="Luxury flagship storefront at dusk with glowing window displays" loading="lazy" width={1920} height={832} className="landing-kenburns absolute inset-0 h-full w-full object-cover" />
        <div className="landing-break-fade absolute inset-0" />
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-6 pb-16">
          <p className="reveal max-w-2xl font-display text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.05] text-primary-foreground">
            Every window, every shelf, every drop — <em>a license behind it.</em>
          </p>
        </div>
      </section>

      {/* 7 verticals */}
      <section id="verticals" className="mx-auto max-w-7xl px-6 py-28">
        <div className="reveal">
          <SectionLabel n="06">Industries</SectionLabel>
          <h2 className="max-w-3xl font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-tight">Thirteen industries. One shared language for IP.</h2>
        </div>
        <div className="reveal mt-12 flex flex-wrap gap-2">
          {verticals.map((v) => (
            <button key={v.key} onClick={() => setActive(v)}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all ${active.key === v.key ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"}`}>
              <v.icon className="h-4 w-4" />{v.label}
            </button>
          ))}
        </div>
        <div key={active.key} className="mt-8 grid animate-fade-in gap-6 md:grid-cols-3">
          {[["Typical deal", active.deal], ["Revenue model", active.model], ["Automated protection", active.rule]].map(([l, v]) => (
            <div key={l} className="rounded-3xl border border-border bg-card/50 p-8">
              <div className="font-mono text-xs uppercase tracking-widest text-primary">{l}</div>
              <div className="mt-4 font-display text-2xl leading-snug">{v}</div>
            </div>
          ))}
        </div>
      </section>

      <BrandAuditSection />

      {/* 8 sandbox */}
      <section id="sandbox" className="mx-auto max-w-7xl px-6 py-28">
        <div className="reveal grid gap-10 rounded-[2rem] border border-border bg-card/50 p-8 md:p-14 lg:grid-cols-2">
          <div>
            <SectionLabel n="07">Try it</SectionLabel>
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-tight">Simulate a {active.label.toLowerCase()} deal.</h2>
            <p className="mt-4 text-muted-foreground">Data modeled by LicenseFlow valuation algorithms, calibrated against global transaction frameworks and cross-border commercial benchmarks.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {verticals.map((v) => (
                <button key={v.key} onClick={() => setActive(v)} className={`rounded-full border px-3 py-1 text-xs ${active.key === v.key ? "border-primary bg-primary/15 text-foreground" : "border-border text-muted-foreground"}`}>{v.label}</button>
              ))}
            </div>
            <div className="mt-10 space-y-8">
              <div>
                <div className="mb-3 text-sm text-muted-foreground">Territory</div>
                <div className="flex flex-wrap gap-2">
                  {territories.map((t) => (
                    <button key={t.key} onClick={() => setTerritory(t.key)} className={`rounded-full border px-3 py-1 text-xs ${territory === t.key ? "border-primary bg-primary/15 text-foreground" : "border-border text-muted-foreground"}`}>{t.label}</button>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Worldwide is the baseline rate. North America adds 10%, APAC adds 5%, and Europe subtracts 10% to allow for VAT and import duty. These adjustments are illustrative modeling factors, not market benchmarks.
                </p>
              </div>
              <div>
                <div className="mb-3 flex justify-between text-sm"><span className="text-muted-foreground">Projected annual sales</span><span className="font-mono">{fmt(sales[0])}</span></div>
                <Slider value={sales} onValueChange={setSales} min={100_000} max={20_000_000} step={100_000} />
                <div className="mt-3 flex gap-2">
                  {(["retail", "wholesale"] as const).map((b) => (
                    <button key={b} onClick={() => setBase(b)} className={`rounded-full border px-3 py-1 text-xs ${base === b ? "border-primary bg-primary/15 text-foreground" : "border-border text-muted-foreground"}`}>
                      {b === "retail" ? "Retail price" : "Wholesale price"}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-3 flex justify-between text-sm"><span className="text-muted-foreground">Allowed deductions (returns, discounts)</span><span className="font-mono">{deductions[0]}%</span></div>
                <Slider value={deductions} onValueChange={setDeductions} min={0} max={15} step={1} />
              </div>
              <div>
                <div className="mb-3 flex justify-between text-sm"><span className="text-muted-foreground">Advance / minimum guarantee</span><span className="font-mono">{fmt(advance[0])}</span></div>
                <Slider value={advance} onValueChange={setAdvance} min={0} max={2_000_000} step={25_000} />
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-3xl border border-border bg-background/70 p-8">
            <div className="text-sm text-muted-foreground">Annual royalties · median {sim.band.median}% of {fmt(sim.netBase)} net sales</div>
            <div className="mt-2 font-display text-6xl text-gradient-gold">{fmt(sim.royalties.median)}</div>
            <div className="mt-3 font-mono text-xs text-muted-foreground">
              {fmt(sales[0])} {base} {base === "retail" ? "→ 50% wholesale" : ""} − {deductions[0]}% deductions = {fmt(sim.netBase)} royalty base
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {([["Low", sim.band.low, sim.royalties.low], ["Median", sim.band.median, sim.royalties.median], ["High", sim.band.high, sim.royalties.high]] as const).map(([l, p, v]) => (
                <div key={l} className="rounded-xl border border-border p-3">
                  <div className="text-xs text-muted-foreground">{l} · {p}%</div>
                  <div className="mt-1 font-mono text-sm">{fmt(v)}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Advance paid back in</span><span className="font-mono">{advance[0] > 0 ? `${sim.recoupMonths} months` : "—"}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Guaranteed year-1 income</span><span className="font-mono">{fmt(sim.year1Payout)}</span></div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Projections from our deal-structure engine, reflecting standard deduction caps, recoupment timelines and median wholesale-to-retail conversion across international markets. Indicative, not a quote.</p>
            <Button asChild className="mt-10 rounded-full"><Link to="/sla/multi-token">Build this agreement <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          </div>
        </div>
      </section>


      {/* full-bleed cinematic break: culture */}
      <section aria-label="Stadiums, runways and exhibitions" className="relative h-[70vh] min-h-[420px] overflow-hidden">
        <img src={breakCulture} alt="Stadium at sunset, a fashion runway and a sculpture exhibition hall" loading="lazy" width={1920} height={832} className="landing-kenburns absolute inset-0 h-full w-full object-cover" />
        <div className="landing-break-fade absolute inset-0" />
        <div aria-hidden className="landing-caption-scrim absolute inset-x-0 bottom-0 h-3/5" />
        <div className="relative mx-auto flex h-full max-w-7xl items-end px-6 pb-16">
          <p className="reveal max-w-2xl font-display text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.05] text-primary-foreground">
            From arenas to runways to galleries — <em>every right, commanded.</em>
          </p>
        </div>
      </section>

      {/* 9 CTA */}
      <section className="relative overflow-hidden py-36 text-center">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[140px]" />
        <div className="reveal relative mx-auto max-w-4xl px-6">
          <h2 className="font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-[1]">Every idea deserves a <em className="text-gradient-gold">fair, provable</em> deal.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">Join brands, creators, studios and law firms licensing IP across the world.</p>
          <div className="mt-10 flex justify-center gap-4">
            <Button asChild size="lg" className="rounded-full px-8 shadow-glow"><Link to="/auth">Get started</Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-border bg-transparent px-8 hover:bg-secondary"><Link to="/knowledge-base">Learn more</Link></Button>
          </div>
        </div>
      </section>

      {/* 10 footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} LicenseFlow. The operating system for global IP.</span>
          <div className="flex gap-6">
            <Link to="/ipyieldhub/marketplace" className="hover:text-foreground">Marketplace</Link>
            <Link to="/sla" className="hover:text-foreground">Smart Licensing</Link>
            <Link to="/royalfin" className="hover:text-foreground">RoyalFin</Link>
            <Link to="/knowledge-base" className="hover:text-foreground">Knowledge</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
