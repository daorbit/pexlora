const UNSAFE_CHARACTERS = /[\\/:*?"<>|\u0000-\u001f]+/g;

export function safeFileName(name: string, replacement = "") {
  return name.replace(UNSAFE_CHARACTERS, replacement).trim();
}

export function baseName(fileName: string) {
  const dot = fileName.lastIndexOf(".");
  return dot > 0 ? fileName.slice(0, dot) : fileName;
}

export function extensionOf(fileName: string) {
  const dot = fileName.lastIndexOf(".");
  return dot > 0 ? fileName.slice(dot + 1).toLowerCase() : "";
}

export function renameBase(fileName: string, nextBase: string) {
  const base = safeFileName(nextBase).replace(/^\.+/, "");
  if (!base) return fileName;
  const extension = extensionOf(fileName);
  return extension ? `${base}.${extension}` : base;
}

export function withExtension(fileName: string, extension: string, suffix = "") {
  return `${baseName(fileName)}${suffix}.${extension}`;
}
