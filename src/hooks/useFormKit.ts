"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { analyticsEvents } from "@/config/analytics";
import { formKitCopy } from "@/content/form-kit";
import { useAiAction } from "@/hooks/useAiAction";
import { useWorkspacePerks } from "@/hooks/useWorkspacePerks";
import { describeRun } from "@/lib/activity/describe-run";
import { track } from "@/lib/analytics/track";
import type { Upsell } from "@/lib/api/upsell";
import { getFileError } from "@/lib/files/detect";
import { formKitChecks, readImageTones, type FormKitCheck } from "@/lib/form-kit/checks";
import { examRules, ruleFileName, ruleOptions, type FormKitExam, type FormKitRule, type FormKitRules } from "@/lib/form-kit/rules";
import { getFormPhotoError } from "@/lib/image/options";
import { toast } from "@/lib/toast/store";
import { vibrate } from "@/lib/utils/haptics";
import { readFormRules } from "@/services/ai-api";
import { reportFileActivity } from "@/services/activity-api";
import { ApiRequestError } from "@/services/api-client";
import { formPhotoFile } from "@/services/local-tools";

const REPROCESS_DELAY_MS = 800;

export type FormKitResult = { blob: Blob; name: string; width: number; height: number; checks: FormKitCheck[] };

export type FormKitSlot = {
  file: File;
  status: "waiting" | "working" | "done" | "error";
  result?: FormKitResult;
  error?: string;
};

export type FormKitSource = { kind: "ai" } | { kind: "exam"; exam: FormKitExam };

type Notice = { message: string; upsell: Upsell } | null;

async function makeResult(rule: FormKitRule, file: File): Promise<FormKitResult> {
  const processed = await formPhotoFile(file, ruleOptions(rule));
  reportFileActivity([describeRun("form-kit", [file], processed)]);
  track(analyticsEvents.toolDone, { tool: "form-kit", done: 1, failed: 0 });
  const width = processed.dimensions?.width ?? 0;
  const height = processed.dimensions?.height ?? 0;
  const output = { blob: processed.blob, width, height };
  return { ...output, name: ruleFileName(rule), checks: formKitChecks(rule, output, await readImageTones(processed.blob)) };
}

export function useFormKit() {
  const perks = useWorkspacePerks();
  const ai = useAiAction(readFormRules);
  const [notice, setNotice] = useState("");
  const [rules, setRules] = useState<FormKitRules | null>(null);
  const [source, setSource] = useState<FormKitSource | null>(null);
  const [slots, setSlots] = useState<Record<string, FormKitSlot>>({});
  const [fileNotice, setFileNotice] = useState<Notice>(null);
  const runs = useRef<Record<string, number>>({});
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  useEffect(() => {
    const pending = timers.current;
    return () => Object.values(pending).forEach(clearTimeout);
  }, []);

  const patchSlot = useCallback((id: string, run: number, patch: Partial<FormKitSlot>) => {
    if (runs.current[id] !== run) return;
    setSlots((current) => (current[id] ? { ...current, [id]: { ...current[id], ...patch } } : current));
  }, []);

  const process = useCallback(
    async (rule: FormKitRule, file: File) => {
      const run = (runs.current[rule.id] ?? 0) + 1;
      runs.current[rule.id] = run;
      const waiting = Boolean(getFormPhotoError(ruleOptions(rule)));
      setSlots((current) => ({ ...current, [rule.id]: { file, status: waiting ? "waiting" : "working" } }));
      if (waiting) return;

      try {
        const result = await makeResult(rule, file);
        patchSlot(rule.id, run, { status: "done", result });
        vibrate("success");
      } catch (error) {
        const message = error instanceof Error ? error.message : formKitCopy.slots.failed;
        patchSlot(rule.id, run, { status: "error", error: message });
        if (error instanceof ApiRequestError) setFileNotice({ message, upsell: error.upsell });
        vibrate("error");
      }
    },
    [patchSlot],
  );

  const applyRules = (next: FormKitRules, nextSource: FormKitSource) => {
    runs.current = {};
    setRules(next);
    setSource(nextSource);
    setSlots({});
    setFileNotice(null);
  };

  const readNotice = async () => {
    const data = await ai.run(notice);
    if (data) applyRules({ uploads: data.uploads, declarationText: data.declarationText }, { kind: "ai" });
  };

  const pickExam = (exam: FormKitExam) => {
    ai.reset();
    applyRules(examRules(exam), { kind: "exam", exam });
  };

  const updateRule = (id: string, patch: Partial<FormKitRule>) => {
    if (!rules) return;
    const rule = { ...rules.uploads.find((upload) => upload.id === id)!, ...patch };
    setRules({ ...rules, uploads: rules.uploads.map((upload) => (upload.id === id ? rule : upload)) });
    const file = slots[id]?.file;
    if (!file) return;
    clearTimeout(timers.current[id]);
    timers.current[id] = setTimeout(() => process(rule, file), REPROCESS_DELAY_MS);
  };

  const setFile = (rule: FormKitRule, file: File) => {
    const error = getFileError(file, ["image"], true, perks);
    if (error) {
      toast.error(error);
      return;
    }
    setFileNotice(null);
    clearTimeout(timers.current[rule.id]);
    process(rule, file);
  };

  const removeFile = (id: string) => {
    runs.current[id] = (runs.current[id] ?? 0) + 1;
    clearTimeout(timers.current[id]);
    setSlots((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  };

  const startOver = () => {
    Object.values(timers.current).forEach(clearTimeout);
    runs.current = {};
    setRules(null);
    setSource(null);
    setSlots({});
    setFileNotice(null);
    ai.reset();
  };

  const uploads = rules?.uploads ?? [];
  const ready = uploads.flatMap((rule) => {
    const result = slots[rule.id]?.result;
    return slots[rule.id]?.status === "done" && result ? [result] : [];
  });

  return {
    notice,
    setNotice,
    ai,
    rules,
    uploads,
    source,
    slots,
    ready,
    fileNotice,
    working: Object.values(slots).some((slot) => slot.status === "working"),
    readNotice,
    pickExam,
    updateRule,
    setFile,
    removeFile,
    startOver,
  };
}

export type FormKit = ReturnType<typeof useFormKit>;
