"use client";

import { useMemo, useSyncExternalStore } from "react";
import { parseList, type LocalList } from "@/lib/storage/local-list";

const serverSnapshot = () => "";

export function useLocalList(list: LocalList) {
  const raw = useSyncExternalStore(list.subscribe, list.readRaw, serverSnapshot);
  return useMemo(() => parseList(raw), [raw]);
}
