import { useState } from "react";
import { BadgeCheck, ExternalLink, Loader2, SearchCheck, ShieldQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

type Rec = { registry: string; url: string; title: string; snippet: string; number: string | null; status: string | null; classes: string | null; owner: string | null };
type Res = { checkedAt: string; registries: string[]; found: boolean; numberMatch: boolean | null; records: Rec[] };

export type RegistryRecord = Rec;

export function RegistryCheck({ mark, jurisdiction, number, onApply }: { mark: string; jurisdiction: "us" | "eu" | "global"; number?: string; onApply?: (r: Rec) => void }) {
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState<Res | null>(null);
  const [err, setErr] = useState("");

  const run = async () => {
    if (mark.trim().length < 2) return setErr("Enter a brand name first");
    setLoading(true); setErr(""); setRes(null);
    const { data, error } = await supabase.functions.invoke("trademark-verify", { body: { mark: mark.trim(), jurisdiction, number: number?.trim() || "" } });
    setLoading(false);
    if (error || data?.error) return setErr(data?.error || "Registry lookup is unavailable right now. Try again shortly.");
    setRes(data);
  };

  return (
    <div className="rounded-2xl border border-border/60 bg-background/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm"><SearchCheck className="h-4 w-4 text-primary" /> Is it registered?</div>
        <Button size="sm" variant="outline" className="rounded-full" onClick={run} disabled={loading}>
          {loading ? <><Loader2 className="mr-1 h-4 w-4 animate-spin" /> Checking registries…</> : "Check official registries"}
        </Button>
      </div>
      {err && <p className="mt-3 text-sm text-destructive">{err}</p>}
      {res && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full border border-success/40 bg-success/10 px-2 py-0.5 text-success">Live registry search</span>
            <span className="text-muted-foreground">{res.registries.join(" · ")} · {new Date(res.checkedAt).toLocaleString()}</span>
          </div>
          {!res.found ? (
            <p className="flex items-start gap-2 text-sm text-muted-foreground"><ShieldQuestion className="mt-0.5 h-4 w-4 shrink-0 text-warning" /> No public registration found for “{mark}”. It may be unregistered — consider filing before licensing.</p>
          ) : (
            <>
              {res.numberMatch !== null && (
                <p className={`text-sm ${res.numberMatch ? "text-success" : "text-warning"}`}>
                  {res.numberMatch ? "Your registration number matches a public record." : "Your registration number was not found in these results — double-check it."}
                </p>
              )}
              <ul className="space-y-2">
                {res.records.slice(0, 4).map((r) => (
                  <li key={r.url} className="rounded-xl border border-border/60 p-3 text-sm">
                    <div className="flex items-start justify-between gap-3">
                      <p className="min-w-0 break-words font-medium"><BadgeCheck className="mr-1 inline h-4 w-4 text-primary" />{r.title}</p>
                      <a href={r.url} target="_blank" rel="noreferrer" className="shrink-0 text-primary"><ExternalLink className="h-4 w-4" /></a>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span>Registry: <span className="text-foreground">{r.registry}</span></span>
                      <span>Reg. no: <span className="font-mono text-foreground">{r.number || "—"}</span></span>
                      <span>Status: <span className="text-foreground">{r.status || "—"}</span></span>
                      <span>Classes: <span className="text-foreground">{r.classes || "—"}</span></span>
                      {r.owner && <span className="col-span-2 break-words">Owner: <span className="text-foreground">{r.owner}</span></span>}
                    </div>
                    {onApply && <Button size="sm" variant="secondary" className="mt-2 h-7 rounded-full text-xs" onClick={() => onApply(r)}>Use this record</Button>}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground">Details are read from public registry pages. Open the link to confirm the official record.</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
