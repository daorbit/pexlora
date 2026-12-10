import { formKitCopy } from "@/content/form-kit";
import type { FormKitKind } from "@/lib/form-kit/rules";
import { createCanvas } from "@/lib/files/convert/canvas-cover";
import type { FormPhotoOptions } from "@/lib/image/options";

export type FormKitCheck = { key: string; ok: boolean; label: string };

export type ImageTones = { border: number; ink: number; paper: number };

export type CheckRule = FormPhotoOptions & { kind: FormKitKind };

export type MeasuredImage = { bytes: number; width: number; height: number; tones: ImageTones };

export type CheckLabels = {
  sizeOk: string;
  sizeOff: (actual: string, target: string) => string;
  sizeFree: (actual: string) => string;
  kbOk: string;
  kbHigh: (actual: string, limit: string) => string;
  kbLow: (actual: string, limit: string) => string;
  lightBackground: string;
  darkBackground: string;
  inkOk: string;
  inkFaint: string;
};

const SAMPLE_SIDE = 160;
const BORDER_SHARE = 0.08;
const INK_PERCENTILE = 0.03;
const PAPER_PERCENTILE = 0.6;
const LIGHT_BACKGROUND = 150;
const LIGHT_PAPER = 165;
const INK_CONTRAST = 90;

const luma = (data: Uint8ClampedArray, index: number) => 0.2126 * data[index] + 0.7152 * data[index + 1] + 0.0722 * data[index + 2];

function percentile(sorted: number[], share: number) {
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * share))] ?? 0;
}

export function tonesOf(bitmap: ImageBitmap): ImageTones {
  const scale = Math.min(1, SAMPLE_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const { context } = createCanvas({ width, height });
  context.drawImage(bitmap, 0, 0, width, height);
  const { data } = context.getImageData(0, 0, width, height);

  const band = Math.max(1, Math.round(Math.min(width, height) * BORDER_SHARE));
  const values: number[] = [];
  let borderSum = 0;
  let borderCount = 0;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const value = luma(data, (y * width + x) * 4);
      values.push(value);
      if (x < band || y < band || x >= width - band || y >= height - band) {
        borderSum += value;
        borderCount += 1;
      }
    }
  }

  values.sort((a, b) => a - b);
  return { border: borderSum / borderCount, ink: percentile(values, INK_PERCENTILE), paper: percentile(values, PAPER_PERCENTILE) };
}

export async function readImageTones(blob: Blob): Promise<ImageTones> {
  const bitmap = await createImageBitmap(blob);
  try {
    return tonesOf(bitmap);
  } finally {
    bitmap.close();
  }
}

export async function measureFile(file: File): Promise<MeasuredImage> {
  const { decodeImage } = await import("@/lib/files/convert/image-decode");
  const bitmap = await decodeImage(file);
  try {
    return { bytes: file.size, width: bitmap.width, height: bitmap.height, tones: tonesOf(bitmap) };
  } finally {
    bitmap.close();
  }
}

const formatKb = (bytes: number) => `${Math.round(bytes / 1024).toLocaleString("en-IN")} KB`;
const formatPixels = (width: number, height: number) => formKitCopy.slots.pixels(width, height);

export function photoChecks(rule: CheckRule, image: MeasuredImage, labels: CheckLabels): FormKitCheck[] {
  const pixels = formatPixels(image.width, image.height);
  const fixedSize = rule.width !== null || rule.height !== null;
  const sizeMatches = (rule.width === null || rule.width === image.width) && (rule.height === null || rule.height === image.height);
  const target = formKitCopy.slots.pixels(rule.width, rule.height);
  const size: FormKitCheck = !fixedSize
    ? { key: "size", ok: true, label: labels.sizeFree(pixels) }
    : { key: "size", ok: sizeMatches, label: sizeMatches ? labels.sizeOk : labels.sizeOff(pixels, target) };

  const kb = image.bytes / 1024;
  const kbLabel = formatKb(image.bytes);
  const weight: FormKitCheck =
    rule.maxKb !== null && kb > rule.maxKb
      ? { key: "kb", ok: false, label: labels.kbHigh(kbLabel, `${rule.maxKb} KB`) }
      : rule.minKb !== null && kb < rule.minKb
        ? { key: "kb", ok: false, label: labels.kbLow(kbLabel, `${rule.minKb} KB`) }
        : { key: "kb", ok: true, label: labels.kbOk };

  const { tones } = image;
  const light = rule.kind === "photo" ? tones.border >= LIGHT_BACKGROUND : tones.paper >= LIGHT_PAPER && tones.paper - tones.ink >= INK_CONTRAST;
  const tone: FormKitCheck =
    rule.kind === "photo"
      ? { key: "tone", ok: light, label: light ? labels.lightBackground : labels.darkBackground }
      : { key: "tone", ok: light, label: light ? labels.inkOk : labels.inkFaint };

  return [size, weight, tone];
}

export type FormKitOutput = { blob: Blob; width: number; height: number };

export function formKitChecks(rule: CheckRule, output: FormKitOutput, tones: ImageTones): FormKitCheck[] {
  return photoChecks(rule, { bytes: output.blob.size, width: output.width, height: output.height, tones }, formKitCopy.checks);
}
