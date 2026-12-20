import Link from "next/link";
import type { HubItem } from "@/config/tool-hub";
import { HubItemIcon } from "@/components/tools/HubItemIcon";
import { ResponsiveLabel } from "@/components/ui/ResponsiveLabel";

export const hubTileGridClass = "grid w-full grid-cols-3 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4";

export function HubCard({ item }: { item: HubItem }) {
  return (
    <div className="group relative h-full">
      <Link
        href={item.href}
        className="flex h-full flex-col items-center gap-2 rounded-2xl border border-separator bg-surface px-1.5 pt-3.5 pb-3 text-center transition-[translate,box-shadow,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:bg-subtle sm:flex-row sm:items-start sm:gap-3.5 sm:p-4 sm:text-left sm:group-hover:-translate-y-0.5 sm:group-hover:border-border-strong sm:group-hover:shadow-card"
      >
        <HubItemIcon src={item.iconSrc} size="lg" className="size-11" />
        <span className="flex w-full min-w-0 flex-col sm:flex-1 sm:gap-1">
          <h3 className="line-clamp-2 text-[12.5px] leading-tight font-semibold tracking-[-0.015em] sm:text-[15px] sm:whitespace-normal">
            <ResponsiveLabel short={item.shortName ?? item.name} full={item.name} />
          </h3>
          <span className="text-secondary max-sm:hidden sm:line-clamp-2 sm:text-[13px] sm:leading-normal">{item.description}</span>
        </span>
      </Link>
    </div>
  );
}
