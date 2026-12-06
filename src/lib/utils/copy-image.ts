import { hasTouchScreen } from "@/lib/utils/platform";

const CLIPBOARD_TYPE = "image/png";

export function canCopyImages() {
  return (
    !hasTouchScreen() &&
    typeof ClipboardItem !== "undefined" &&
    typeof navigator.clipboard?.write === "function"
  );
}

export function isCopyableImage(type: string) {
  return type.startsWith("image/") && type !== "image/svg+xml";
}

async function toPng(blob: Blob) {
  if (blob.type === CLIPBOARD_TYPE) return blob;
  const bitmap = await createImageBitmap(blob);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0);
  bitmap.close();
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((png) => (png ? resolve(png) : reject(new Error("PNG encode failed"))), CLIPBOARD_TYPE),
  );
}

export async function copyImage(blob: Blob) {
  await navigator.clipboard.write([new ClipboardItem({ [CLIPBOARD_TYPE]: toPng(blob) })]);
}
