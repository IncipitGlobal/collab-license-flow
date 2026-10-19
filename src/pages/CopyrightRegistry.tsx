import { useCallback, useEffect, useState } from "react";
import MainLayout from "@/components/MainLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookMarked, Plus, Trash2, Fingerprint, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

type Work = {
  id: string;
  title: string;
  work_type: string;
  author: string | null;
  description: string | null;
  registration_number: string | null;
  jurisdiction: string | null;
  registration_date: string | null;
  status: string;
  content_hash: string | null;
  created_at: string;
};

const WORK_TYPES = ["literary", "music", "visual_art", "photography", "film_video", "software", "character", "design", "other"];
const EMPTY = { title: "", work_type: "other", author: "", description: "", registration_number: "", jurisdiction: "Worldwide", registration_date: "" };

const schema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  author: z.string().trim().max(120),
  registration_number: z.string().trim().max(60),
});

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default function CopyrightRegistry() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [works, setWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const load = useCallback(async () => {
    if (!user) { setLoading(false); return; }
    const { data, error } = await supabase.from("copyright_registry").select("*").order("created_at", { ascending: false });
    setLoading(false);
    if (error) return toast({ title: "Could not load registry", description: error.message, variant: "destructive" });
    setWorks((data as Work[]) ?? []);
  }, [user, toast]);

  useEffect(() => { load(); }, [load]);

  const register = async () => {
    const p = schema.safeParse(form);
    if (!p.success) return toast({ title: p.error.issues[0].message, variant: "destructive" });
    if (!user) return toast({ title: "Sign in to register works", variant: "destructive" });
    setSaving(true);
    const content_hash = await sha256(JSON.stringify({ ...form, at: new Date().toISOString() }));
    const { error } = await supabase.from("copyright_registry").insert({
      user_id: user.id,
      title: form.title.trim(),
      work_type: form.work_type,
      author: form.author.trim() || null,
      description: form.description.trim() || null,
      registration_number: form.registration_number.trim() || null,
      jurisdiction: form.jurisdiction,
      registration_date: form.registration_date || null,
      status: "registered",
      content_hash,
    });
    setSaving(false);
    if (error) return toast({ title: "Registration failed", description: error.message, variant: "destructive" });
    setForm(EMPTY);
    toast({ title: "Work registered", description: "Sealed with a SHA-256 fingerprint." });
    load();
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from("copyright_registry").delete().eq("id", id);
    if (error) return toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    setWorks((w) => w.filter((x) => x.id !== id));
  };

  return (
    <MainLayout>
      <div className="p-6">
        <PageHeader
          title="Copyright Registry"
          description="Register creative works, seal them with a cryptographic fingerprint, and keep a tamper-proof ownership record."
          icon={<BookMarked className="h-6 w-6 text-primary" />}
        />

        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <Card>
            <CardHeader><CardTitle className="text-base">Register a work</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <Input placeholder="Work title *" value={form.title} maxLength={200} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              <Select value={form.work_type} onValueChange={(v) => setForm({ ...form, work_type: v })}>
                <SelectTrigger><SelectValue placeholder="Work type" /></SelectTrigger>
                <SelectContent>
                  {WORK_TYPES.map((t) => <SelectItem key={t} value={t}>{t.replace("_", " ")}</SelectItem>)}
                </SelectContent>
              </Select>
              <Input placeholder="Author / creator" value={form.author} maxLength={120} onChange={(e) => setForm({ ...form, author: e.target.value })} />
              <Textarea placeholder="Description" value={form.description} maxLength={1000} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              <Input placeholder="Official registration no. (optional)" value={form.registration_number} maxLength={60} onChange={(e) => setForm({ ...form, registration_number: e.target.value })} />
              <Select value={form.jurisdiction} onValueChange={(v) => setForm({ ...form, jurisdiction: v })}>
                <SelectTrigger><SelectValue placeholder="Jurisdiction" /></SelectTrigger>
                <SelectContent>
                  {["Worldwide", "United States", "European Union", "United Kingdom", "APAC"].map((j) => <SelectItem key={j} value={j}>{j}</SelectItem>)}
                </SelectContent>
              </Select>
              <Input type="date" value={form.registration_date} onChange={(e) => setForm({ ...form, registration_date: e.target.value })} />
              <Button className="w-full" onClick={register} disabled={saving}>
                {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                Register & seal
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Registered works ({works.length})</CardTitle></CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-10"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
              ) : works.length === 0 ? (
                <EmptyState
                  icon={<BookMarked className="h-6 w-6" />}
                  title="No works registered yet"
                  description="Register your first work to create a tamper-proof ownership record."
                />
              ) : (
                <ul className="space-y-3">
                  {works.map((w) => (
                    <li key={w.id} className="rounded-md border border-border p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium">{w.title}</span>
                            <Badge variant="secondary">{w.work_type.replace("_", " ")}</Badge>
                            <Badge variant="outline">{w.status}</Badge>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {[w.author, w.jurisdiction, w.registration_date].filter(Boolean).join(" · ")}
                          </p>
                          {w.registration_number && (
                            <p className="mt-1 text-xs text-muted-foreground">Reg. {w.registration_number}</p>
                          )}
                          {w.content_hash && (
                            <p className="mt-2 flex items-center gap-1 break-all font-mono text-xs text-muted-foreground">
                              <Fingerprint className="h-3.5 w-3.5 shrink-0" />
                              SHA-256 {w.content_hash.slice(0, 24)}…
                            </p>
                          )}
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => remove(w.id)} aria-label={`Delete ${w.title}`}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
