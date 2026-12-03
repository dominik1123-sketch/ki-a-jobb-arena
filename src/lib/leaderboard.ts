import type { PlayerStats } from "./fortnite.server";

export type SortKey = "wins" | "kills" | "kd" | "matches";
export type RankRow = { epicName: string; stats: PlayerStats | null };

/** Highest first; players without stats go to the bottom. */
export function sortRows<T extends RankRow>(rows: T[], key: SortKey): T[] {
  return [...rows].sort((a, b) => (b.stats?.[key] ?? -1) - (a.stats?.[key] ?? -1));
}
