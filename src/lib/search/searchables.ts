import type { DashboardNavItem } from "@/config/dashboard";
import { hubCategoryLabel, type HubItem } from "@/config/tool-hub";
import { toolKeywords } from "@/content/search-keywords";
import type { Searchable } from "@/lib/search/rank-items";

export function navItemSearchable(item: DashboardNavItem): Searchable {
  return {
    title: item.label,
    text: [item.description, item.group ?? "", item.subtitle],
    keywords: item.key ? toolKeywords[item.key] : undefined,
  };
}

export function hubItemSearchable(item: HubItem): Searchable {
  return {
    title: item.name,
    text: [item.shortName ?? "", item.description, hubCategoryLabel(item.category)],
    keywords: toolKeywords[item.key],
  };
}
