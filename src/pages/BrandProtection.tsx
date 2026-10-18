import { useEffect, useState } from "react";
import MainLayout from "@/components/MainLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ShieldAlert, Plus, Send, Gavel, Trash2, Fingerprint, Radar, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { RegistryCheck } from "@/components/landing/RegistryCheck";

type Asset = { id: string; name: string; owner: string; channels: string; keywords: string; registration: string; msrp: string; jurisdiction?: "us" | "eu" | "global"; registrySource?: string; registryStatus?: string; registryUrl?: string };
const EMPTY_ASSET: Omit<Asset, "id"> = { name: "", owner: "", channels: "", keywords: "", registration: "", msrp: "", jurisdiction: "global", registrySource: "", registryStatus: "", registryUrl: "" };
const jurFromRegistry = (r: string): "us" | "eu" | "global" => /uspto|us\b/i.test(r) ? "us" : /euipo|eu\b/i.test(r) ? "eu" : "global";
type Finding = {
  id: string; assetId: string; url: string; marketplace: string; seller: string; email: string; address: string; social: string;
  price: string; threat: "low" | "medium" | "high"; hash: string;
  status: "detected" | "notice_sent" | "taken_down" | "escalated"; noticeHash?: string; cureBy?: string; createdAt: string;
};

const KEY = "brand-protection-v1";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "") as { assets: Asset[]; findings: Finding[] }; } catch { return { assets: [], findings: [] }; } };

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

const assetSchema = z.object({ name: z.string().trim().min(1, "Name is required").max(120) });
const findingSchema = z.object({ url: z.string().trim().url("Enter a valid listing link").max(500), email: z.string().trim().email().max(255).or(z.literal("")) });

const STATUS_LABEL: Record<Finding["status"], string> = { detected: "Detected", notice_sent: "Notice sent", taken_down: "Taken down", escalated: "Escalated to legal" };
const STATUS_VARIANT: Record<Finding["status"], "secondary" | "default" | "outline" | "destructive"> = { detected: "secondary", notice_sent: "default", taken_down: "outline", escalated: "destructive" };

function noticeText(a: Asset, f: Finding) {
  const reg = a.registration ? ` (Reg. ${a.registration}${a.registryStatus ? ` — Status: ${a.registryStatus}` : ""})` : "";
  const src = a.registryUrl ? `\nOfficial registry record${a.registrySource ? ` (${a.registrySource})` : ""}: ${a.registryUrl}` : "";
  return `CEASE AND DESIST NOTICE\n\nTo: ${f.seller || "Listing operator"}${f.address ? `, ${f.address}` : ""}\nRe: Unauthorized use of "${a.name}"${reg}${src}\nListing: ${f.url}\n\n${a.owner || "The rights holder"} owns the intellectual property rights in "${a.name}". The listing above offers goods bearing this IP without authorization.\n\nWe demand that you remove the listing and stop all sales within 10 days. Evidence of this listing has been sealed with SHA-256 fingerprint ${f.hash.slice(0, 16)}…\n\nIf the listing is not removed, we reserve the right to file marketplace takedowns and start legal proceedings without further notice.`;
}

export default function BrandProtection() {
  const { toast } = useToast();
  const [data, setData] = useState(load);
  const [assetForm, setAssetForm] = useState<Omit<Asset, "id">>(EMPTY_ASSET);
  const [findingFor, setFindingFor] = useState<string | null>(null);
  const [ff, setFf] = useState({ url: "", marketplace: "", seller: "", email: "", address: "", social: "", price: "", threat: "medium" as Finding["threat"] });
  const [notice, setNotice] = useState<{ finding: Finding; text: string } | null>(null);
  const [jur, setJur] = useState<"us" | "eu" | "global">("global");

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(data)); }, [data]);
  useEffect(() => {
    const b = new URLSearchParams(window.location.search).get("brand");
    if (b) setAssetForm((f) => ({ ...f, name: b.slice(0, 120) }));
  }, []);

  const [scanning, setScanning] = useState<string | null>(null);
  const scan = async (a: Asset) => {
    setScanning(a.id);
    const { data: res, error } = await supabase.functions.invoke("counterfeit-scan", { body: { brand: a.name, keywords: a.keywords, official: a.channels } });
    setScanning(null);
    if (error || res?.error) return toast({ title: "Scan failed", description: res?.error || error?.message, variant: "destructive" });
    const known = new Set(data.findings.map((f) => f.url));
    const fresh = (res.results as { url: string; title: string; marketplace: string }[]).filter((r) => !known.has(r.url));
    const createdAt = new Date().toISOString();
    const items: Finding[] = await Promise.all(fresh.map(async (r) => ({
      id: crypto.randomUUID(), assetId: a.id, url: r.url, marketplace: r.marketplace, seller: r.title.slice(0, 120), email: "", address: "", social: "", price: "",
      threat: "medium" as const, hash: await sha256(JSON.stringify({ url: r.url, title: r.title, createdAt })), status: "detected" as const, createdAt,
    })));
    setData((d) => ({ ...d, findings: [...items, ...d.findings] }));
    toast({ title: `${items.length} new listing${items.length === 1 ? "" : "s"} found`, description: "Review each one before sending a notice." });
  };

  const addAsset = () => {
    const p = assetSchema.safeParse(assetForm);
    if (!p.success) return toast({ title: p.error.issues[0].message, variant: "destructive" });
    setData((d) => ({ ...d, assets: [{ id: crypto.randomUUID(), ...assetForm, jurisdiction: jur }, ...d.assets] }));
    setAssetForm(EMPTY_ASSET);
  };

  const addFinding = async () => {
    const p = findingSchema.safeParse(ff);
    if (!p.success || !findingFor) return toast({ title: p.success ? "Pick an asset" : p.error.issues[0].message, variant: "destructive" });
    const createdAt = new Date().toISOString();
    const hash = await sha256(JSON.stringify({ ...ff, createdAt }));
    setData((d) => ({ ...d, findings: [{ id: crypto.randomUUID(), assetId: findingFor, ...ff, hash, status: "detected", createdAt }, ...d.findings] }));
    setFindingFor(null);
    setFf({ url: "", marketplace: "", seller: "", email: "", address: "", social: "", price: "", threat: "medium" });
  };

  const update = (id: string, patch: Partial<Finding>) => setData((d) => ({ ...d, findings: d.findings.map((f) => (f.id === id ? { ...f, ...patch } : f)) }));

  const sendNotice = async () => {
    if (!notice) return;
    const noticeHash = await sha256(notice.text);
    const cureBy = new Date(Date.now() + 10 * 864e5).toISOString();
    update(notice.finding.id, { status: "notice_sent", noticeHash, cureBy });
    if (notice.finding.email) window.open(`mailto:${encodeURIComponent(notice.finding.email)}?subject=${encodeURIComponent("Cease and Desist Notice")}&body=${encodeURIComponent(notice.text)}`);
    setNotice(null);
    toast({ title: "Notice sealed", description: "10-day cure period started." });
  };

  return (
    <MainLayout>
      <div className="p-6">
        <PageHeader title="Brand Protection Radar" description="Monitor any IP, log counterfeit listings with sealed evidence, and send cease and desist notices." icon={<ShieldAlert className="h-6 w-6 text-primary" />} />

        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <Card>
            <CardHeader><CardTitle className="text-base">Register an asset to monitor</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">No agreement needed — any brand, character or product can be monitored.</p>
              <Input placeholder="Brand / IP name *" value={assetForm.name} maxLength={120} onChange={(e) => setAssetForm({ ...assetForm, name: e.target.value })} />
              <Input placeholder="Owner entity" value={assetForm.owner} maxLength={120} onChange={(e) => setAssetForm({ ...assetForm, owner: e.target.value })} />
              <Input placeholder="Official stores / domains" value={assetForm.channels} maxLength={300} onChange={(e) => setAssetForm({ ...assetForm, channels: e.target.value })} />
              <Input placeholder="Keywords to watch" value={assetForm.keywords} maxLength={300} onChange={(e) => setAssetForm({ ...assetForm, keywords: e.target.value })} />
              <Input placeholder="Trademark / registration no." value={assetForm.registration} maxLength={60} onChange={(e) => setAssetForm({ ...assetForm, registration: e.target.value })} />
              <div className="flex gap-1">
                {(["global", "us", "eu"] as const).map((j) => (
                  <Button key={j} type="button" size="sm" variant={jur === j ? "default" : "outline"} className="h-7 flex-1 text-xs" onClick={() => setJur(j)}>{j === "global" ? "Global" : j.toUpperCase()}</Button>
                ))}
              </div>
              <RegistryCheck mark={assetForm.name} jurisdiction={jur} number={assetForm.registration} onApply={(r) => {
                const j = jurFromRegistry(r.registry); setJur(j);
                setAssetForm((f) => ({ ...f, jurisdiction: j, registration: (r.number || f.registration).slice(0, 60), owner: f.owner || (r.owner || "").slice(0, 120), registrySource: r.registry, registryStatus: r.status || "", registryUrl: r.url }));
                toast({ title: "Registry record applied", description: `${r.registry}${r.number ? ` · ${r.number}` : ""}` });
              }} />
              <Input placeholder="Official price range (e.g. $40–$60)" value={assetForm.msrp} maxLength={40} onChange={(e) => setAssetForm({ ...assetForm, msrp: e.target.value })} />
              <Button className="w-full" onClick={addAsset}><Plus className="mr-1 h-4 w-4" />Add asset</Button>
            </CardContent>
          </Card>

          <div className="space-y-6 min-w-0">
            {data.assets.length === 0 && <EmptyState title="No monitored assets yet" description="Register your first brand or IP on the left." />}
            {data.assets.map((a) => {
              const fs = data.findings.filter((f) => f.assetId === a.id);
              return (
                <Card key={a.id}>
                  <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
                    <div className="min-w-0">
                      <CardTitle className="text-lg break-words">{a.name}</CardTitle>
                      <p className="text-xs text-muted-foreground break-words">{[a.owner, a.registration && `Reg. ${a.registration}`, a.registryStatus && `Status: ${a.registryStatus}`, a.registrySource, a.jurisdiction && a.jurisdiction.toUpperCase(), a.msrp].filter(Boolean).join(" · ")}</p>
                      {a.registryUrl && <a href={a.registryUrl} target="_blank" rel="noreferrer noopener" className="text-xs text-primary underline break-all">Official registry record</a>}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" disabled={scanning === a.id} onClick={() => scan(a)}>{scanning === a.id ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Radar className="mr-1 h-4 w-4" />}Scan now</Button>
                      <Button size="sm" onClick={() => setFindingFor(a.id)}><Plus className="mr-1 h-4 w-4" />Log listing</Button>
                      <Button size="icon" variant="ghost" aria-label="Remove asset" onClick={() => setData((d) => ({ assets: d.assets.filter((x) => x.id !== a.id), findings: d.findings.filter((f) => f.assetId !== a.id) }))}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {fs.length === 0 && <p className="text-sm text-muted-foreground">No suspicious listings logged.</p>}
                    {fs.map((f) => (
                      <div key={f.id} className="rounded-lg border p-4 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={f.threat === "high" ? "destructive" : "secondary"}>{f.threat} threat</Badge>
                          <Badge variant={STATUS_VARIANT[f.status]}>{STATUS_LABEL[f.status]}</Badge>
                          {f.marketplace && <span className="text-sm font-medium">{f.marketplace}</span>}
                          {f.price && <span className="text-sm text-muted-foreground">at {f.price}</span>}
                        </div>
                        <a href={f.url} target="_blank" rel="noreferrer noopener" className="block text-sm text-primary underline break-all">{f.url}</a>
                        <p className="text-xs text-muted-foreground break-words">{[f.seller, f.email, f.address, f.social].filter(Boolean).join(" · ") || "No seller details"}</p>
                        <p className="flex items-center gap-1 text-xs font-mono text-muted-foreground break-all"><Fingerprint className="h-3 w-3 shrink-0" />{f.hash.slice(0, 32)}…</p>
                        {f.cureBy && <p className="text-xs">Must be removed by {new Date(f.cureBy).toLocaleDateString()}</p>}
                        <div className="flex flex-wrap gap-2 pt-1">
                          {f.status === "detected" && <Button size="sm" onClick={() => setNotice({ finding: f, text: noticeText(a, f) })}><Send className="mr-1 h-4 w-4" />Cease & desist</Button>}
                          {f.status === "notice_sent" && <>
                            <Button size="sm" variant="outline" onClick={() => update(f.id, { status: "taken_down" })}>Mark taken down</Button>
                            <Button size="sm" variant="destructive" onClick={() => update(f.id, { status: "escalated" })}><Gavel className="mr-1 h-4 w-4" />Escalate to legal</Button>
                          </>}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      <Dialog open={!!findingFor} onOpenChange={(o) => !o && setFindingFor(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Log a suspicious listing</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Listing link *" value={ff.url} maxLength={500} onChange={(e) => setFf({ ...ff, url: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="Marketplace / site" value={ff.marketplace} maxLength={80} onChange={(e) => setFf({ ...ff, marketplace: e.target.value })} />
              <Input placeholder="Price seen" value={ff.price} maxLength={30} onChange={(e) => setFf({ ...ff, price: e.target.value })} />
              <Input placeholder="Seller name" value={ff.seller} maxLength={120} onChange={(e) => setFf({ ...ff, seller: e.target.value })} />
              <Input placeholder="Seller email" value={ff.email} maxLength={255} onChange={(e) => setFf({ ...ff, email: e.target.value })} />
              <Input placeholder="Seller address" value={ff.address} maxLength={200} onChange={(e) => setFf({ ...ff, address: e.target.value })} />
              <Input placeholder="Social account" value={ff.social} maxLength={120} onChange={(e) => setFf({ ...ff, social: e.target.value })} />
            </div>
            <div className="flex gap-2">
              {(["low", "medium", "high"] as const).map((t) => <Button key={t} size="sm" variant={ff.threat === t ? "default" : "outline"} onClick={() => setFf({ ...ff, threat: t })}>{t}</Button>)}
            </div>
            <Button className="w-full" onClick={addFinding}>Save and seal evidence</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!notice} onOpenChange={(o) => !o && setNotice(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>Review cease & desist</DialogTitle></DialogHeader>
          <Textarea rows={14} value={notice?.text ?? ""} onChange={(e) => notice && setNotice({ ...notice, text: e.target.value })} className="font-mono text-xs" />
          <p className="text-xs text-muted-foreground">Have a lawyer review notices before sending. Sending opens your email app with the notice ready.</p>
          <Button onClick={sendNotice}><Send className="mr-1 h-4 w-4" />Seal and send</Button>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
