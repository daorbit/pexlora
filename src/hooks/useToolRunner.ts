"use client";

import { useCallback } from "react";
import { analyticsEvents } from "@/config/analytics";
import type { WorkspaceToolSlug } from "@/config/tools";
import { toastCopy } from "@/content/toasts";
import type { BatchSummary } from "@/hooks/useFileQueue";
import { describeRun } from "@/lib/activity/describe-run";
import { track } from "@/lib/analytics/track";
import type { ToolOptions } from "@/lib/image/options";
import type { ProcessedFile } from "@/lib/metadata/types";
import { toast } from "@/lib/toast/store";
import { vibrate } from "@/lib/utils/haptics";
import type { FileActivityEvent } from "@/lib/validations/file-activity";
import { reportFileActivity } from "@/services/activity-api";
import type { ToolAction } from "@/components/workspace/toolBehaviors";

type RunnerQueue = {
  readyCount: number;
  process: (run: (file: File) => Promise<ProcessedFile>) => Promise<BatchSummary>;
  combine: (run: (files: File[]) => Promise<ProcessedFile>) => Promise<BatchSummary>;
};

export function useToolRunner(
  tool: WorkspaceToolSlug,
  action: ToolAction | undefined,
  options: ToolOptions,
  blocked: boolean,
  queue: RunnerQueue,
) {
  const { process, combine, readyCount } = queue;

  return useCallback(async () => {
    if (!action || blocked) return;
    const { run: runFile, combine: runAll } = action;
    track(analyticsEvents.toolRun, { tool, files: readyCount });
    const events: FileActivityEvent[] = [];
    const recorded = async (files: File[], result: Promise<ProcessedFile>) => {
      const processed = await result;
      events.push(describeRun(tool, files, processed));
      return processed;
    };
    let summary: BatchSummary | null = null;
    if (runAll) summary = await combine((files) => recorded(files, runAll(files, options)));
    else if (runFile) summary = await process((file) => recorded([file], runFile(file, options)));
    reportFileActivity(events);
    if (!summary) return;

    const { done, failed } = summary;
    track(analyticsEvents.toolDone, { tool, done, failed });
    if (done) toast.success(action.doneToast?.(done) ?? toastCopy.filesDone(done, action.doneLabel));
    if (failed) toast.error(toastCopy.filesFailed(failed));
    if (done || failed) vibrate(failed ? "error" : "success");
  }, [action, blocked, combine, options, process, readyCount, tool]);
}
