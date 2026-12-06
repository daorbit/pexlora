"use client";

import { useEffect } from "react";
import { useLocalList } from "@/hooks/useLocalList";
import { recentToolsList } from "@/lib/storage/tool-lists";

export function useRecentTools() {
  return useLocalList(recentToolsList);
}

export function useRememberTool(key: string) {
  useEffect(() => {
    recentToolsList.write([key, ...recentToolsList.read().filter((item) => item !== key)]);
  }, [key]);
}
