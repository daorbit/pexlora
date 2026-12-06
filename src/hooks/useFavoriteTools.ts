"use client";

import { useCallback } from "react";
import { useLocalList } from "@/hooks/useLocalList";
import { favoriteToolsList } from "@/lib/storage/tool-lists";

export function useFavoriteTools() {
  const favorites = useLocalList(favoriteToolsList);

  const toggle = useCallback((key: string) => {
    const current = favoriteToolsList.read();
    const next = current.includes(key) ? current.filter((item) => item !== key) : [key, ...current];
    favoriteToolsList.write(next);
    return !current.includes(key);
  }, []);

  return { favorites, toggle };
}
