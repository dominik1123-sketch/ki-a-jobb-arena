export type PlayerStats = {
  accountId: string;
  name: string;
  level: number;
  wins: number;
  kills: number;
  matches: number;
  kd: number;
  winRate: number;
  top10: number;
  minutesPlayed: number;
  solo: ModeStats | null;
  duo: ModeStats | null;
  squad: ModeStats | null;
};
export type ModeStats = { wins: number; kills: number; matches: number; kd: number; winRate: number };
export type StatsResult = { ok: true; stats: PlayerStats } | { ok: false; error: "no_key" | "not_found" | "private" | "failed" };

type RawMode = { wins?: number; kills?: number; matches?: number; kd?: number; winRate?: number; top10?: number; minutesPlayed?: number } | null | undefined;

function mode(m: RawMode): ModeStats | null {
  if (!m) return null;
  return { wins: m.wins ?? 0, kills: m.kills ?? 0, matches: m.matches ?? 0, kd: m.kd ?? 0, winRate: m.winRate ?? 0 };
}

export async function fetchPlayerStats(name: string): Promise<StatsResult> {
  const key = process.env["FORTNITE_API_KEY"];
  if (!key) return { ok: false, error: "no_key" };
  try {
    const res = await fetch(`https://fortnite-api.com/v2/stats/br/v2?name=${encodeURIComponent(name)}&image=none`, {
      headers: { Authorization: key },
    });
    if (res.status === 404) return { ok: false, error: "not_found" };
    if (res.status === 403) return { ok: false, error: "private" };
    if (!res.ok) {
      console.error("fortnite stats", res.status, await res.text());
      return { ok: false, error: "failed" };
    }
    const json = (await res.json()) as {
      data: {
        account: { id: string; name: string };
        battlePass?: { level?: number };
        stats: { all: { overall?: RawMode; solo?: RawMode; duo?: RawMode; squad?: RawMode } };
      };
    };
    const o = json.data.stats.all.overall ?? {};
    return {
      ok: true,
      stats: {
        accountId: json.data.account.id,
        name: json.data.account.name,
        level: json.data.battlePass?.level ?? 0,
        wins: o.wins ?? 0,
        kills: o.kills ?? 0,
        matches: o.matches ?? 0,
        kd: o.kd ?? 0,
        winRate: o.winRate ?? 0,
        top10: o.top10 ?? 0,
        minutesPlayed: o.minutesPlayed ?? 0,
        solo: mode(json.data.stats.all.solo),
        duo: mode(json.data.stats.all.duo),
        squad: mode(json.data.stats.all.squad),
      },
    };
  } catch (e) {
    console.error("fortnite stats error", e);
    return { ok: false, error: "failed" };
  }
}

export type ShopItem = { id: string; name: string; rarity: string; type: string; image: string; price: number };

export async function fetchShop(lang: string): Promise<ShopItem[]> {
  try {
    const res = await fetch(`https://fortnite-api.com/v2/shop?language=${lang}`);
    if (!res.ok) return [];
    const json = (await res.json()) as {
      data?: { entries?: Array<{
        offerId?: string; finalPrice?: number;
        brItems?: Array<{ id: string; name: string; rarity?: { displayValue?: string }; type?: { displayValue?: string }; images?: { icon?: string; featured?: string; smallIcon?: string } }>;
        newDisplayAsset?: { renderImages?: Array<{ image?: string }> };
      }> };
    };
    const out: ShopItem[] = [];
    const seen = new Set<string>();
    for (const e of json.data?.entries ?? []) {
      const item = e.brItems?.[0];
      if (!item || seen.has(item.id)) continue;
      const image = e.newDisplayAsset?.renderImages?.[0]?.image ?? item.images?.featured ?? item.images?.icon;
      if (!image) continue;
      seen.add(item.id);
      out.push({ id: item.id, name: item.name, rarity: item.rarity?.displayValue ?? "", type: item.type?.displayValue ?? "", image, price: e.finalPrice ?? 0 });
    }
    return out.slice(0, 120);
  } catch {
    return [];
  }
}

export type MapData = { image: string; blank: string; pois: string[] };

export async function fetchMap(lang: string): Promise<MapData | null> {
  try {
    const res = await fetch(`https://fortnite-api.com/v1/map?language=${lang}`);
    if (!res.ok) return null;
    const json = (await res.json()) as { data: { images: { pois: string; blank: string }; pois: Array<{ id: string; name: string }> } };
    const names = Array.from(new Set(json.data.pois.map((p) => p.name).filter((n) => n && !n.includes("_")))).sort();
    return { image: json.data.images.pois, blank: json.data.images.blank, pois: names };
  } catch {
    return null;
  }
}

export type Cosmetic = { id: string; name: string; type: string; typeLabel: string; rarity: string; image: string };
export async function fetchNewCosmetics(lang: string): Promise<Cosmetic[]> {
  try {
    const r = await fetch(`https://fortnite-api.com/v2/cosmetics/new?language=${lang}`);
    if (!r.ok) return [];
    const j = (await r.json()) as { data?: { items?: { br?: Array<Record<string, any>> } } };
    return (j.data?.items?.br ?? []).slice(0, 200).map((c) => ({
      id: String(c["id"]), name: String(c["name"] ?? ""), type: String(c["type"]?.value ?? ""), typeLabel: String(c["type"]?.displayValue ?? ""),
      rarity: String(c["rarity"]?.value ?? "common"), image: String(c["images"]?.icon ?? c["images"]?.smallIcon ?? ""),
    })).filter((c) => c.image);
  } catch { return []; }
}

export type NewsItem = { id: string; title: string; body: string; image: string };
export async function fetchNews(lang: string): Promise<NewsItem[]> {
  try {
    const r = await fetch(`https://fortnite-api.com/v2/news/br?language=${lang}`);
    if (!r.ok) return [];
    const j = (await r.json()) as { data?: { motds?: Array<Record<string, any>> } };
    return (j.data?.motds ?? []).map((m) => ({ id: String(m["id"]), title: String(m["title"] ?? ""), body: String(m["body"] ?? ""), image: String(m["image"] ?? "") }));
  } catch { return []; }
}
