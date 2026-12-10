import { FORM_KIT_DECLARATION_MAX_CHARACTERS, FORM_KIT_MAX_UPLOADS, FORM_PHOTO_KB_RANGE, MAX_RESIZE_DIMENSION } from "@/config/limits";
import { acceptAttribute } from "@/config/file-formats";
import { formPresets, type FormPreset } from "@/config/form-presets";
import { formKitCopy } from "@/content/form-kit";
import type { FormPhotoOptions } from "@/lib/image/options";

export const FORM_KIT_ACCEPT = acceptAttribute(["image"], true);

export const FORM_KIT_KINDS =["photo", "signature", "thumb", "declaration"] as const;
export type FormKitKind = (typeof FORM_KIT_KINDS)[number];

export type FormKitRule = FormPhotoOptions & { id: string; kind: FormKitKind; label: string };

export type FormKitRules = { uploads: FormKitRule[]; declarationText: string | null };

const MIN_SIDE = 20;
const LABEL_MAX = 40;
const KIND_SUFFIX = /\s+(Passport |Postcard )?(Photo|Signature|Thumb Impression|Handwritten Declaration)$/;

function cleanInt(value: unknown, min: number, max: number) {
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number)) return null;
  const rounded = Math.round(number);
  return rounded >= min && rounded <= max ? rounded : null;
}

function cleanKind(value: unknown): FormKitKind {
  return FORM_KIT_KINDS.includes(value as FormKitKind) ? (value as FormKitKind) : "photo";
}

type RawUpload = { kind?: unknown; label?: unknown; width?: unknown; height?: unknown; minKb?: unknown; maxKb?: unknown };

export function cleanRules(raw: { uploads?: unknown; declarationText?: unknown }): FormKitRules {
  const uploads = (Array.isArray(raw.uploads) ? (raw.uploads as RawUpload[]) : []).slice(0, FORM_KIT_MAX_UPLOADS).map((upload, index) => {
    const kind = cleanKind(upload.kind);
    const maxKb = cleanInt(upload.maxKb, FORM_PHOTO_KB_RANGE.min, FORM_PHOTO_KB_RANGE.max);
    const minKb = cleanInt(upload.minKb, 1, FORM_PHOTO_KB_RANGE.max);
    return {
      id: `upload-${index}`,
      kind,
      label: String(upload.label ?? "").trim().slice(0, LABEL_MAX) || formKitCopy.kinds[kind],
      width: cleanInt(upload.width, MIN_SIDE, MAX_RESIZE_DIMENSION),
      height: cleanInt(upload.height, MIN_SIDE, MAX_RESIZE_DIMENSION),
      minKb: minKb !== null && maxKb !== null && minKb >= maxKb ? null : minKb,
      maxKb,
    };
  });
  const declaration = String(raw.declarationText ?? "").trim().slice(0, FORM_KIT_DECLARATION_MAX_CHARACTERS);
  return { uploads, declarationText: declaration || null };
}

export type FormKitExam = { id: string; label: string; presets: FormPreset[] };

export const formKitExams: FormKitExam[] = [...new Set(formPresets.map((preset) => preset.exam))]
  .map((exam) => {
    const presets = formPresets.filter((preset) => preset.exam === exam);
    return { id: presets[0].slug, label: presets[0].name.replace(KIND_SUFFIX, ""), presets };
  })
  .filter((exam) => exam.presets.length > 1);

export function examRules(exam: FormKitExam): FormKitRules {
  return {
    uploads: exam.presets.map((preset) => ({
      id: preset.slug,
      kind: preset.kind,
      label: preset.name,
      width: preset.width,
      height: preset.height,
      minKb: preset.minKb,
      maxKb: preset.maxKb,
    })),
    declarationText: null,
  };
}

export function ruleFileName(rule: FormKitRule) {
  const base = rule.label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${base || rule.kind}.jpg`;
}

export function ruleOptions({ width, height, minKb, maxKb }: FormKitRule): FormPhotoOptions {
  return { width, height, minKb, maxKb };
}
