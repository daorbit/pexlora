"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { WorkspaceToolSlug } from "@/config/tools";
import { readToolSettings } from "@/lib/storage/tool-settings";

const subscribe = () => () => undefined;

export function useRememberedSettings(tool: WorkspaceToolSlug, enabled: boolean) {
  const read = useCallback(() => (enabled ? readToolSettings(tool) : ""), [tool, enabled]);
  const saved = useSyncExternalStore(subscribe, read, () => "");
  return useMemo(() => new URLSearchParams(saved), [saved]);
}
