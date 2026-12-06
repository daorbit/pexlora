import type { HubItem } from "@/config/tool-hub";
import { cn } from "@/lib/utils/cn";
import { staggerDelay } from "@/lib/utils/stagger";
import { HubCard, hubTileGridClass } from "@/components/home/HubCard";

type HubTileListProps = { items: HubItem[]; label?: string; className?: string };

export function HubTileList({ items, label, className }: HubTileListProps) {
  return (
    <ul aria-label={label} className={cn(hubTileGridClass, className)}>
      {items.map((item, index) => (
        <li key={item.key} className={cn("min-w-0 motion-safe:animate-fade-up", staggerDelay(index))}>
          <HubCard item={item} />
        </li>
      ))}
    </ul>
  );
}
