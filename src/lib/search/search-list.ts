import type { DashboardNavItem } from "@/config/dashboard";
import { rankItems } from "@/lib/search/rank-items";
import { navItemSearchable } from "@/lib/search/searchables";

export type PinnedGroup = { title: string; keys: readonly string[] };

function pinnedItems(items: DashboardNavItem[], groups: PinnedGroup[]) {
  return groups.flatMap(({ title, keys }) =>
    keys.flatMap((key) => items.find((item) => item.key === key) ?? []).map((item) => ({ ...item, group: title })),
  );
}

export function buildSearchList(items: DashboardNavItem[], query: string, pinned: PinnedGroup[], bestTitle: string) {
  if (query.trim()) return rankItems(items, query, navItemSearchable).map((item) => ({ ...item, group: bestTitle }));
  return [...pinnedItems(items, pinned), ...items];
}
