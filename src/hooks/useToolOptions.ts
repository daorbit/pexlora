"use client";

import { useCallback, useMemo, useState } from "react";
import type { WorkspaceToolSlug } from "@/config/tools";
import { useLocationSearch } from "@/hooks/useLocationSearch";
import { useRememberedSettings } from "@/hooks/useRememberedSettings";
import { DEFAULT_TOOL_OPTIONS, type ToolOptions } from "@/lib/image/options";
import { saveToolSettings } from "@/lib/storage/tool-settings";
import { replaceSearchParams } from "@/lib/url/search-params";
import { optionsFromParams, optionsToParams } from "@/lib/url/tool-params";

export function useToolOptions(tool: WorkspaceToolSlug, initialOptions?: Partial<ToolOptions>) {
  const [base] = useState<ToolOptions>(() => ({ ...DEFAULT_TOOL_OPTIONS, ...initialOptions }));
  const remember = !initialOptions;
  const remembered = useRememberedSettings(tool, remember);
  const [local, setLocal] = useState<ToolOptions | null>(null);
  const params = useLocationSearch();

  const start = useMemo(() => optionsFromParams(tool, remembered, base), [tool, remembered, base]);
  const current = local ?? start;
  const options = useMemo(() => optionsFromParams(tool, params, current), [tool, params, current]);

  const setOptions = useCallback(
    (next: ToolOptions) => {
      setLocal(next);
      const updates = optionsToParams(tool, next);
      replaceSearchParams(updates);
      if (remember) saveToolSettings(tool, updates);
    },
    [tool, remember],
  );

  const patchOptions = useCallback(
    (patch: Partial<ToolOptions>) => {
      setLocal((value) => ({ ...(value ?? start), ...patch }));
    },
    [start],
  );

  return [options, setOptions, patchOptions] as const;
}
