"use client";

import { Star } from "lucide-react";
import { favoritesCopy } from "@/content/tool-finder";
import { useFavoriteTools } from "@/hooks/useFavoriteTools";
import { toast } from "@/lib/toast/store";
import { cn } from "@/lib/utils/cn";

type FavoriteButtonProps = { toolKey: string; name: string; labelled?: boolean; className?: string };

const shapes = {
  icon: "size-8 justify-center rounded-full text-tertiary hover:text-foreground",
  labelled:
    "h-8 gap-1.5 rounded-md border border-separator bg-surface px-2.5 text-[12.5px] font-semibold text-secondary hover:border-border-strong hover:text-foreground",
};

export function FavoriteButton({ toolKey, name, labelled, className }: FavoriteButtonProps) {
  const { favorites, toggle } = useFavoriteTools();
  const saved = favorites.includes(toolKey);
  const label = saved ? favoritesCopy.remove(name) : favoritesCopy.add(name);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={labelled ? undefined : label}
      title={label}
      data-saved={saved || undefined}
      onClick={() => {
        const added = toggle(toolKey);
        toast.success(added ? favoritesCopy.added(name) : favoritesCopy.removed(name));
      }}
      className={cn(
        "inline-flex items-center transition-[color,border-color,opacity,scale] focus-visible:outline-2 focus-visible:outline-ring active:scale-95",
        shapes[labelled ? "labelled" : "icon"],
        saved && "text-accent-text",
        className,
      )}
    >
      <Star className={cn("size-4 shrink-0", saved && "fill-primary motion-safe:animate-pop")} strokeWidth={2.2} aria-hidden />
      {labelled && <span>{saved ? favoritesCopy.savedShort : favoritesCopy.saveShort}</span>}
    </button>
  );
}
