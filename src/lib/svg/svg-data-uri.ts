const UNSAFE = /[%#<>?[\\\]^`{|}\r\n\t]/g;
const CHUNK = 0x8000;

export const DATA_URI_ENCODINGS = ["url", "base64"] as const;
export type DataUriEncoding = (typeof DATA_URI_ENCODINGS)[number];

function toBase64(text: string) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let start = 0; start < bytes.length; start += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(start, start + CHUNK));
  }
  return btoa(binary);
}

function toUrlEncoded(text: string) {
  const compact = text.replace(/>\s+</g, "><").replace(/\s+/g, " ").trim();
  const quoted = compact.includes("'") ? compact : compact.replace(/"/g, "'");
  return quoted.replace(UNSAFE, (character) => encodeURIComponent(character)).replace(/"/g, "%22");
}

export function svgDataUri(text: string, encoding: DataUriEncoding) {
  return encoding === "base64" ? `data:image/svg+xml;base64,${toBase64(text)}` : `data:image/svg+xml,${toUrlEncoded(text)}`;
}

export function cssBackground(uri: string) {
  return `background-image: url("${uri.replace(/"/g, "%22")}");`;
}
