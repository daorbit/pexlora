import { downloadBlob, downloadZip } from "@/lib/utils/download";
import { hasTouchScreen } from "@/lib/utils/platform";

export type SavableFile = { blob: Blob; name: string };

export function isAppleMobile() {
  if (typeof navigator === "undefined") return false;
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

const NOT_GALLERY_TYPES = ["image/svg+xml"];

export function isGalleryMedia(type: string) {
  if (NOT_GALLERY_TYPES.includes(type)) return false;
  return type.startsWith("image/") || type.startsWith("video/");
}

export function canSaveToPhotos() {
  return isAppleMobile() && typeof navigator.canShare === "function";
}

export function canShareToApps() {
  return !isAppleMobile() && hasTouchScreen() && typeof navigator.canShare === "function";
}

function toShareFiles(files: SavableFile[]) {
  return files.map((file) => new File([file.blob], file.name, { type: file.blob.type }));
}

function photoShareFiles(files: SavableFile[]) {
  if (!canSaveToPhotos() || !files.every((file) => isGalleryMedia(file.blob.type))) return null;
  const shareable = toShareFiles(files);
  return navigator.canShare({ files: shareable }) ? shareable : null;
}

type ShareOutcome = "shared" | "cancelled" | "failed";

async function share(files: File[]): Promise<ShareOutcome> {
  try {
    await navigator.share({ files });
    return "shared";
  } catch (error) {
    return error instanceof DOMException && error.name === "AbortError" ? "cancelled" : "failed";
  }
}

export async function shareFiles(files: SavableFile[]): Promise<ShareOutcome> {
  const shareable = toShareFiles(files);
  if (typeof navigator.canShare !== "function" || !navigator.canShare({ files: shareable })) return "failed";
  return share(shareable);
}

export async function saveFiles(files: SavableFile[], zipName: string) {
  const shareable = photoShareFiles(files);
  if (shareable) {
    const outcome = await share(shareable);
    if (outcome !== "failed") return outcome === "shared";
  }
  if (files.length === 1) downloadBlob(files[0].blob, files[0].name);
  else await downloadZip(files, zipName);
  return true;
}
