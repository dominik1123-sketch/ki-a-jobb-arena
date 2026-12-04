import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fetchMap, fetchNewCosmetics, fetchNews, fetchPlayerStats, fetchShop, type PlayerStats } from "./fortnite.server";

const langSchema = z.object({ lang: z.enum(["hu", "en", "de"]) });

export const getPlayer = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ name: z.string().trim().min(3).max(32) }).parse(d))
  .handler(async ({ data }) => fetchPlayerStats(data.name));

export type LeaderRow = { epicName: string; stats: PlayerStats | null };

export const getLeaderboard = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.from("players").select("epic_name").order("created_at").limit(100);
  if (error) {
    console.error(error);
    return { rows: [] as LeaderRow[], noKey: false };
  }
  const noKey = !process.env["FORTNITE_API_KEY"];
  const rows: LeaderRow[] = await Promise.all(
    (data ?? []).map(async (p) => {
      if (noKey) return { epicName: p.epic_name, stats: null };
      const r = await fetchPlayerStats(p.epic_name);
      return { epicName: p.epic_name, stats: r.ok ? r.stats : null };
    }),
  );
  return { rows, noKey };
});

export const joinLeaderboard = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ name: z.string().trim().min(3).max(32).regex(/^[\p{L}\p{N} ._\-]+$/u) }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    if (process.env["FORTNITE_API_KEY"]) {
      const r = await fetchPlayerStats(data.name);
      if (!r.ok && r.error === "not_found") return { ok: false as const, error: "not_found" as const };
    }
    const { error } = await supabaseAdmin.from("players").insert({ epic_name: data.name });
    if (error) return { ok: false as const, error: error.code === "23505" ? ("exists" as const) : ("failed" as const) };
    return { ok: true as const };
  });

export const submitClip = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({
      epicName: z.string().trim().min(3).max(32),
      title: z.string().trim().min(2).max(100),
      videoUrl: z.string().trim().url().max(500).refine((u) => u.startsWith("https://")),
      note: z.string().trim().max(500).optional(),
      kind: z.enum(["clip", "montage", "tiktok", "other"]),
    }).parse(d),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("clip_submissions").insert({
      epic_name: data.epicName, title: data.title, video_url: data.videoUrl, note: data.note || null, kind: data.kind,
    });
    if (error) { console.error(error); return { ok: false }; }
    return { ok: true };
  });

export const getShop = createServerFn({ method: "GET" }).inputValidator((d) => langSchema.parse(d)).handler(async ({ data }) => fetchShop(data.lang === "hu" ? "en" : data.lang));
export const getMap = createServerFn({ method: "GET" }).inputValidator((d) => langSchema.parse(d)).handler(async ({ data }) => fetchMap(data.lang === "hu" ? "en" : data.lang));
export const getCosmetics = createServerFn({ method: "GET" }).inputValidator((d) => langSchema.parse(d)).handler(async ({ data }) => fetchNewCosmetics(data.lang === "hu" ? "en" : data.lang));
export const getNews = createServerFn({ method: "GET" }).inputValidator((d) => langSchema.parse(d)).handler(async ({ data }) => fetchNews(data.lang === "hu" ? "en" : data.lang));
