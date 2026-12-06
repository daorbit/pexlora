"use client";

import { Heart } from "lucide-react";
import { hubItemsByKeys } from "@/config/tool-hub";
import { favoritesCopy } from "@/content/tool-finder";
import { useFavoriteTools } from "@/hooks/useFavoriteTools";
import { HubTileList } from "@/components/home/HubTileList";

export function SavedToolsStrip() {
  const { favorites } = useFavoriteTools();
  const items = hubItemsByKeys(favorites);
  if (items.length === 0) return null;

  return (
    <div id="your-tools" className="flex w-full scroll-mt-24 flex-col gap-3 motion-safe:animate-fade-up">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <h3 className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.015em] sm:text-[17px]">
          <Heart className="size-4 fill-primary text-accent-text" strokeWidth={2.2} aria-hidden />
          {favoritesCopy.title}
        </h3>
        <p className="text-[12.5px] text-secondary sm:text-[13px]">{favoritesCopy.hint}</p>
      </div>
      <HubTileList items={items} label={favoritesCopy.title} />
    </div>
  );
}
