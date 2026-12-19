"use client";

import { useCallback, useRef, useState } from "react";
import { formPresets, PHOTO_CHECKER_PRESET_PARAM, type FormPreset } from "@/config/form-presets";
import { photoCheckerCopy, originalCheckLabels } from "@/content/photo-checker";
import { useLocationSearch } from "@/hooks/useLocationSearch";
import { analyticsEvents } from "@/config/analytics";
import { useWorkspacePerks } from "@/hooks/useWorkspacePerks";
import { describeRun } from "@/lib/activity/describe-run";
import { track } from "@/lib/analytics/track";
import type { Upsell } from "@/lib/api/upsell";
import { detectFormat, getFileError } from "@/lib/files/detect";
import { formKitChecks, measureFile, photoChecks, readImageTones, type FormKitCheck, type MeasuredImage } from "@/lib/form-kit/checks";
import type { FormKitKind } from "@/lib/form-kit/rules";
import { getFormPhotoError, type FormPhotoOptions } from "@/lib/image/options";
import { toast } from "@/lib/toast/store";
import { replaceSearchParams } from "@/lib/url/search-params";
import { withExtension } from "@/lib/utils/file-name";
import { vibrate } from "@/lib/utils/haptics";
import { workspacePhase } from "@/lib/workspace/phase";
import { reportFileActivity } from "@/services/activity-api";
import { ApiRequestError } from "@/services/api-client";
import { formPhotoFile } from "@/services/local-tools";

export type CheckedResult = { blob: Blob; name: string; width: number; height: number; checks: FormKitCheck[]; ruleKey: string };

type Notice = { message: string; upsell: Upsell } | null;

const DEFAULT_PRESET = "ibps-photo";

export const presetsFor = (kind: FormKitKind) => formPresets.filter((preset) => preset.kind === kind);

const limitsOf = ({ width, height, minKb, maxKb }: FormPhotoOptions): FormPhotoOptions => ({ width, height, minKb, maxKb });

const findPreset = (slug: string | null) => formPresets.find((preset) => preset.slug === slug);

type CustomRules = { kind: FormKitKind; limits: FormPhotoOptions };

export function usePhotoChecker() {
  const perks = useWorkspacePerks();
  const params = useLocationSearch();
  const [custom, setCustom] = useState<CustomRules | null>(null);
  const preset: FormPreset | undefined = custom ? undefined : (findPreset(params.get(PHOTO_CHECKER_PRESET_PARAM)) ?? findPreset(DEFAULT_PRESET));
  const kind = custom?.kind ?? preset!.kind;
  const limits = custom?.limits ?? limitsOf(preset!);
  const presetSlug = preset?.slug ?? null;
  const [file, setFileState] = useState<File | null>(null);
  const [measured, setMeasured] = useState<MeasuredImage | null>(null);
  const [unreadable, setUnreadable] = useState(false);
  const [result, setResult] = useState<CheckedResult | null>(null);
  const [fixing, setFixing] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const run = useRef(0);

  const rule = { ...limits, kind };
  const ruleKey = JSON.stringify(rule);
  const limitsError = getFormPhotoError(limits);

  const pickPreset = (slug: string) => {
    setCustom(null);
    replaceSearchParams({ [PHOTO_CHECKER_PRESET_PARAM]: slug });
  };

  const setLimits = (next: FormPhotoOptions) => {
    setCustom({ kind, limits: next });
    replaceSearchParams({ [PHOTO_CHECKER_PRESET_PARAM]: null });
  };

  const setKind = (next: FormKitKind) => {
    const first = presetsFor(next)[0];
    if (first) pickPreset(first.slug);
    else setCustom({ kind: next, limits });
  };

  const addFiles = useCallback(
    async (files: File[]) => {
      const next = files[0];
      if (!next) return;
      const error = getFileError(next, ["image"], true, perks);
      if (error) {
        toast.error(error);
        return;
      }
      const current = ++run.current;
      setFileState(next);
      setMeasured(null);
      setUnreadable(false);
      setResult(null);
      setNotice(null);
      try {
        const image = await measureFile(next);
        if (run.current === current) setMeasured(image);
      } catch {
        if (run.current === current) setUnreadable(true);
      }
    },
    [perks],
  );

  const fix = async () => {
    if (!file || limitsError) return;
    const current = run.current;
    setFixing(true);
    setNotice(null);
    try {
      const processed = await formPhotoFile(file, limits);
      reportFileActivity([describeRun("exam-photo-checker", [file], processed)]);
      track(analyticsEvents.toolDone, { tool: "exam-photo-checker", done: 1, failed: 0 });
      const width = processed.dimensions?.width ?? 0;
      const height = processed.dimensions?.height ?? 0;
      const tones = await readImageTones(processed.blob);
      if (run.current !== current) return;
      setResult({
        blob: processed.blob,
        name: withExtension(file.name, "jpg", `-${width}x${height}`),
        width,
        height,
        checks: formKitChecks(rule, { blob: processed.blob, width, height }, tones),
        ruleKey,
      });
      vibrate("success");
    } catch (error) {
      const message = error instanceof Error ? error.message : photoCheckerCopy.verdict.unreadable;
      setNotice({ message, upsell: error instanceof ApiRequestError ? error.upsell : null });
      vibrate("error");
    } finally {
      setFixing(false);
    }
  };

  const clear = () => {
    run.current += 1;
    setFileState(null);
    setMeasured(null);
    setUnreadable(false);
    setResult(null);
    setNotice(null);
  };

  const isJpeg = file ? detectFormat(file)?.id === "jpeg" : true;
  const formatCheck: FormKitCheck = {
    key: "format",
    ok: isJpeg,
    label: isJpeg ? photoCheckerCopy.formatOk : photoCheckerCopy.formatOff(file ? (detectFormat(file)?.label ?? "") : ""),
  };
  const checks = measured ? [...photoChecks(rule, measured, originalCheckLabels), formatCheck] : null;
  const problems = checks?.filter((check) => !check.ok).length ?? 0;
  const stale = Boolean(result && result.ruleKey !== ruleKey);

  const phase = workspacePhase({
    itemCount: file ? 1 : 0,
    readyCount: result && !stale ? 0 : 1,
    doneCount: result && !stale ? 1 : 0,
    isProcessing: fixing,
  });

  return {
    kind,
    presetSlug,
    ruleName: preset?.name ?? photoCheckerCopy.settings.custom,
    limits,
    limitsError,
    file,
    measured,
    unreadable,
    checks,
    problems,
    result,
    stale,
    fixing,
    notice,
    phase,
    setKind,
    pickPreset,
    setLimits,
    addFiles,
    fix,
    clear,
  };
}

export type PhotoChecker = ReturnType<typeof usePhotoChecker>;
