import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const Body = z.object({
  mark: z.string().trim().min(2).max(120),
  jurisdiction: z.enum(["us", "eu", "global"]).default("global"),
  number: z.string().trim().max(60).optional().default(""),
});

const REGISTRIES: Record<string, { name: string; sites: string[] }[]> = {
  us: [{ name: "USPTO", sites: ["tsdr.uspto.gov", "uspto.report", "trademarks.justia.com"] }],
  eu: [{ name: "EUIPO", sites: ["euipo.europa.eu", "tmdn.org"] }],
  global: [
    { name: "WIPO", sites: ["branddb.wipo.int", "wipo.int"] },
    { name: "USPTO", sites: ["tsdr.uspto.gov", "uspto.report", "trademarks.justia.com"] },
    { name: "EUIPO", sites: ["euipo.europa.eu", "tmdn.org"] },
  ],
};

const NUM = /\b(?:Reg(?:istration)?\.?\s*(?:No\.?|Number)?[.:\s#]*|Serial\s*(?:No\.?|Number)?[:\s#]*|EUTM\s*)(\d[\d,]{5,11})\b/i;
const STATUS = /\b(LIVE|DEAD|Registered|Abandoned|Cancelled|Expired|Pending|Published)\b/i;
const CLASSES = /\bClass(?:es)?\s*:?\s*((?:\d{1,2}(?:\s*,\s*|\s+and\s+|\s+))*\d{1,2})\b/i;
const OWNER = /\b(?:trademark of|Owner|Registrant|Applicant|Holder)\s*[:\-]?\s*([A-Z][\w&.,'\- ]{2,80}?)(?:[.;|]|\s{2}|$)/;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  try {
    const parsed = Body.safeParse(await req.json());
    if (!parsed.success) return json({ error: "Invalid input" }, 400);
    const { mark, jurisdiction, number } = parsed.data;
    const key = Deno.env.get("FIRECRAWL_API_KEY");
    if (!key) return json({ error: "Registry lookup not configured" }, 500);

    const regs = REGISTRIES[jurisdiction];
    const sites = regs.flatMap((r) => r.sites);
    const query = `"${mark}" trademark ${number ? `"${number}"` : "registration"} (${sites.map((s) => `site:${s}`).join(" OR ")})`;
    const r = await fetch("https://api.firecrawl.dev/v1/search", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query, limit: 8 }),
    });
    const data = await r.json();
    if (!r.ok) return json({ error: data?.error || "Registry search failed" }, 502);

    const records = (data.data || []).map((x: { url: string; title?: string; description?: string }) => {
      const text = `${x.title || ""} ${x.description || ""}`;
      const host = new URL(x.url).hostname.replace(/^www\./, "");
      const reg = regs.find((g) => g.sites.some((s) => host.endsWith(s)))?.name || host;
      return {
        registry: reg,
        url: x.url,
        title: x.title || "",
        snippet: x.description || "",
        number: text.match(NUM)?.[1]?.replace(/,/g, "") || null,
        status: text.match(STATUS)?.[1] || null,
        classes: text.match(CLASSES)?.[1]?.replace(/\s+and\s+/g, ", ") || null,
        owner: text.match(OWNER)?.[1]?.trim() || null,
      };
    }).filter((x: { title: string; snippet: string }) => `${x.title} ${x.snippet}`.toLowerCase().includes(mark.toLowerCase()));

    const numberMatch = number ? records.some((x: { number: string | null; snippet: string; title: string }) => x.number === number.replace(/\D/g, "") || `${x.title} ${x.snippet}`.includes(number)) : null;
    return json({ checkedAt: new Date().toISOString(), registries: regs.map((g) => g.name), found: records.length > 0, numberMatch, records });
  } catch (e) {
    return json({ error: e instanceof Error ? e.message : "Unknown error" }, 500);
  }
});
