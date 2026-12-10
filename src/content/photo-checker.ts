import type { DropzoneOverride } from "@/content/workspace";
import type { CheckLabels } from "@/lib/form-kit/checks";
import type { FormKitKind } from "@/lib/form-kit/rules";

export const photoCheckerCopy = {
  drop: {
    title: "Drop your photo or signature to check it",
    mobileTitle: "Tap to add a photo",
    note: "Checked in your browser. Your photo is never uploaded.",
    samples: false,
    batch: false,
  } satisfies DropzoneOverride,
  steps: { choose: "Check and fix", done: "Fixed" },
  settings: {
    title: "What is this for?",
    kindLabel: "Upload type",
    kinds: { photo: "Photo", signature: "Signature", thumb: "Thumb", declaration: "Declaration" } satisfies Record<FormKitKind, string>,
    presetsLabel: "Exam",
    custom: "Custom size",
    limitsLabel: "Rules from the notice",
  },
  verdict: {
    checking: "Checking your photo",
    ready: "Looks ready for this form",
    problems: (count: number) => `${count} thing${count === 1 ? "" : "s"} to fix`,
    readyNote: "It matches the rules you set. Check the notice once more before you upload.",
    problemsNote: "Fix It resizes and compresses a copy on this device. Your original stays as it is.",
    unreadable: "This image couldn't be read. Try a JPG or PNG.",
  },
  rulesLine: (name: string, pixels: string, kb: string) => `Checked against ${name} · ${pixels} · ${kb}`,
  changeRules: "Change",
  settingsId: "checker-settings",
  fileMeta: (pixels: string, bytes: string) => `${pixels} · ${bytes}`,
  original: "Your file",
  fixed: "Fixed copy",
  fix: "Fix It for This Form",
  cleanCopy: "Save a Clean JPG Copy",
  fixAgain: "Fix Again",
  fixing: "Fixing",
  save: "Save Fixed Photo",
  replace: "Check Another",
  preview: (label: string) => `${label} preview`,
  formatOk: "Saved as JPG",
  formatOff: (format: string) => `${format} file. Most forms want JPG.`,
  stale: "The rules changed. Fix it again to match.",
  zipName: "fixed-photo",
};

export const originalCheckLabels: CheckLabels = {
  sizeOk: "Size matches",
  sizeOff: (actual, target) => `Is ${actual}, the form asks for ${target}`,
  sizeFree: (actual) => `Size is ${actual}`,
  kbOk: "File size is in range",
  kbHigh: (actual, limit) => `${actual}, the limit is ${limit}`,
  kbLow: (actual, limit) => `${actual}, the minimum is ${limit}`,
  lightBackground: "Light background",
  darkBackground: "Background looks dark. Use a plain, light wall.",
  inkOk: "Dark ink on light paper",
  inkFaint: "Looks faint. Use a darker pen and good light.",
};
