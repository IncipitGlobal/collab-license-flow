import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const Body = z.object({
  brand: z.string().trim().min(2).max(120),
  keywords: z.string().trim().max(300).optional().default(""),
  official: z.string().trim().max(300).optional().default(""),
});

const SITES = ["amazon.com", "aliexpress.com", "temu.com", "ebay.com", "shopee.com", "tiktok.com", "instagram.com", "dhgate.com"];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  try {
    const parsed = Body.safeParse(await req.json());
    if (!parsed.success) return json({ error: "Invalid input" }, 400);
    const { brand, keywords, official } = parsed.data;
    const key = Deno.env.get("FIRECRAWL_API_KEY");
    if (!key) return json({ error: "Scanner not configured" }, 500);

    const officialHosts = official.split(/[\s,]+/).filter(Boolean).map((d) => d.replace(/^https?:\/\/(www\.)?/, "").split("/")[0].toLowerCase());
    const query = `"${brand}" ${keywords} (cheap OR replica OR wholesale OR discount) (${SITES.map((s) => `site:${s}`).join(" OR ")})`;
    const r = await fetch("https://api.firecrawl.dev/v1/search", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query, limit: 15 }),
    });
    const data = await r.json();
    if (!r.ok) return json({ error: data?.error || "Search failed" }, 502);

    const results = (data.data || [])
      .map((x: { url: string; title?: string; description?: string }) => {
        const host = new URL(x.url).hostname.replace(/^www\./, "");
        return { url: x.url, title: x.title || "", snippet: x.description || "", marketplace: SITES.find((s) => host.endsWith(s)) || host };
      })
      .filter((x: { url: string }) => !officialHosts.some((h) => x.url.toLowerCase().includes(h)));
    return json({ results });
  } catch (e) {
    return json({ error: e instanceof Error ? e.message : "Unknown error" }, 500);
  }
});
