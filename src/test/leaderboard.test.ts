import { describe, expect, it } from "vitest";
import { sortRows } from "@/lib/leaderboard";
import { detectLang } from "@/lib/i18n";

const s = (wins: number, kills: number) => ({ accountId: "", name: "", level: 0, wins, kills, matches: 0, kd: 0, winRate: 0, top10: 0, minutesPlayed: 0, solo: null, duo: null, squad: null });

describe("leaderboard", () => {
  it("ranks the player with most wins first, players without stats last", () => {
    const rows = sortRows([{ epicName: "a", stats: s(1, 50) }, { epicName: "x", stats: null }, { epicName: "b", stats: s(9, 2) }], "wins");
    expect(rows.map((r) => r.epicName)).toEqual(["b", "a", "x"]);
  });
  it("can rank by kills", () => {
    expect(sortRows([{ epicName: "a", stats: s(1, 50) }, { epicName: "b", stats: s(9, 2) }], "kills")[0]?.epicName).toBe("a");
  });
});

describe("language detection", () => {
  it("uses Hungarian on a Hungarian computer", () => expect(detectLang(["hu-HU", "en"])).toBe("hu"));
  it("falls back to English for unsupported languages", () => expect(detectLang(["fr-FR"])).toBe("en"));
});
