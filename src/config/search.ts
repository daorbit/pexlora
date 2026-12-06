import { Search } from "lucide-react";
import type { DashboardNavItem } from "@/config/dashboard";
import { hubCategoryLabel, hubItems } from "@/config/tool-hub";

export const publicSearchItems: DashboardNavItem[] = hubItems.map((item) => ({
  key: item.key,
  label: item.name,
  description: hubCategoryLabel(item.category),
  group: hubCategoryLabel(item.category),
  subtitle: item.description,
  icon: Search,
  iconSrc: item.iconSrc,
  href: item.href,
}));
