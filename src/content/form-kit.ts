import { AI_NAME } from "@/config/brand";
import { FORM_KIT_NOTICE_LIMITS } from "@/config/limits";
import type { CheckLabels } from "@/lib/form-kit/checks";
import type { FormKitKind } from "@/lib/form-kit/rules";

export const formKitCopy = {
  kinds: {
    photo: "Photo",
    signature: "Signature",
    thumb: "Thumb impression",
    declaration: "Declaration",
  } satisfies Record<FormKitKind, string>,
  steps: {
    notice: "Paste notice",
    rulesReady: (count: number) => `${count} upload${count === 1 ? "" : "s"} found`,
    files: "Add your files",
    done: "All files ready",
  },
  notice: {
    title: "Your notice",
    label: "Upload rules from the notice",
    hint: 'Copy the "how to upload photo and signature" part of the notice and paste it here.',
    sample:
      "Photograph: 200 x 230 pixels (preferred), file size 20 kb to 50 kb, jpg/jpeg format. Background should preferably be light. Signature (black ink on white paper): 140 x 60 pixels, 10 kb to 20 kb. Left thumb impression: 240 x 240 pixels, 20 kb to 50 kb. Hand written declaration: 800 x 400 pixels, 50 kb to 100 kb. Text: I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.",
    tooShort: `Paste at least ${FORM_KIT_NOTICE_LIMITS.minCharacters} characters of the notice.`,
    read: "Read Upload Rules",
    reading: "Reading the Notice",
    privacy: `Only the text you paste goes to ${AI_NAME}. Your photos never leave this device.`,
    examsLabel: "Or start from an exam",
    examsAria: "Exam",
  },
  rules: {
    title: (count: number) => `${AI_NAME} found ${count} upload${count === 1 ? "" : "s"}`,
    presetTitle: (exam: string) => `${exam} uploads`,
    editable: "Every number stays editable",
    empty: `${AI_NAME} didn't find any upload sizes in this text. Paste the part of the notice that lists the photo and signature sizes, or start from an exam.`,
    columns: { upload: "Upload", width: "Width", height: "Height", minKb: "Min KB", maxKb: "Max KB" },
    any: "Any",
    fieldLabel: (upload: string, field: string) => `${upload} ${field}`,
    check: "Compare these numbers with the official notice before you submit. Notices change, and AI can misread them.",
    presetCheck: "These are common sizes for this exam. Check the latest notice and change any number that differs.",
  },
  declaration: {
    found: "Declaration text found.",
    detail: "Write it out by hand in your own handwriting, then add a photo of the page.",
    show: "Show Text to Copy",
    hide: "Hide Text",
    copy: "Copy Text",
  },
  slots: {
    title: "Your files",
    hint: "Add a file to each card. Everything is resized on this device.",
    ready: "Ready",
    needed: "Needed",
    working: "Working",
    problem: "Check",
    add: (label: string) => `Add ${label}`,
    replace: "Replace",
    remove: (label: string) => `Remove ${label}`,
    pixels: (width: number | null, height: number | null) =>
      width && height ? `${width} x ${height} px` : width ? `${width} px wide` : height ? `${height} px tall` : "Any size",
    kbRange: (minKb: number | null, maxKb: number | null) =>
      maxKb ? (minKb ? `${minKb} to ${maxKb} KB` : `up to ${maxKb} KB`) : "Set a max KB",
    output: (size: string, bytes: string) => `Saved at ${size} · ${bytes}`,
    fixRule: "Set the largest KB for this upload in the rules above, then it's resized.",
    failed: "This file couldn't be resized. Try another photo.",
    preview: (label: string) => `${label} preview`,
    tips: {
      photo: "A recent photo against a plain, light wall, in daylight.",
      signature: "Sign with a dark pen on plain white paper, then crop close to the ink.",
      thumb: "Press your thumb on an ink pad, then on white paper. Photograph it in daylight.",
      declaration: "Write the text on white paper in your own handwriting, then photograph the page flat.",
    } satisfies Record<FormKitKind, string>,
  },
  checks: {
    sizeOk: "Size and shape match",
    sizeOff: (actual, target) => `Saved at ${actual}, the form asks for ${target}`,
    sizeFree: (actual) => `Saved at ${actual}`,
    kbOk: "File size is in range",
    kbHigh: (actual, limit) => `${actual}, still over ${limit}. Try a smaller or simpler photo.`,
    kbLow: (actual, limit) => `${actual}, under the ${limit} minimum. Use a sharper, larger original.`,
    lightBackground: "Light background",
    darkBackground: "Background looks dark. Use a plain, light wall.",
    inkOk: "Dark ink on light paper",
    inkFaint: "Looks faint. Use a darker pen and good light.",
  } satisfies CheckLabels,
  save: {
    progress: (ready: number, total: number) => `${ready} of ${total} files ready`,
    all: (count: number) => `Save ${count} Ready File${count === 1 ? "" : "s"}`,
    one: "Save",
    zipName: "form-uploads",
    note: "Files stay on this device · No EXIF or GPS inside",
  },
};
