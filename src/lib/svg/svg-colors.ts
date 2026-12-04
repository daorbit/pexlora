const PROPERTIES = "stop-color|flood-color|lighting-color|fill|stroke|color";
const ATTRIBUTE = new RegExp(`(\\b(?:${PROPERTIES})\\s*=\\s*)(["'])([^"']*)\\2`, "gi");
const DECLARATION = new RegExp(`(\\b(?:${PROPERTIES})\\s*:\\s*)([^;"'}<>!]*[^;"'}<>!\\s])`, "gi");
const IGNORED = new Set(["", "none", "currentcolor", "inherit", "transparent", "initial", "unset", "context-fill", "context-stroke"]);

export type SvgColor = { key: string; value: string; count: number };

const colorKey = (value: string) => value.trim().toLowerCase().replace(/\s+/g, "");

export const COLOR_PROPERTIES = new Set(PROPERTIES.split("|"));

export function usable(value: string) {
  const key = colorKey(value);
  return !IGNORED.has(key) && !key.startsWith("url(") && !key.startsWith("var(");
}

export function findColors(text: string): SvgColor[] {
  const colors = new Map<string, SvgColor>();
  const add = (value: string) => {
    if (!usable(value)) return;
    const key = colorKey(value);
    const existing = colors.get(key);
    colors.set(key, existing ? { ...existing, count: existing.count + 1 } : { key, value: value.trim(), count: 1 });
  };
  for (const match of text.matchAll(ATTRIBUTE)) add(match[3]);
  for (const match of text.matchAll(DECLARATION)) add(match[2]);
  return [...colors.values()];
}

export function replaceColor(text: string, key: string, next: string) {
  return text
    .replace(ATTRIBUTE, (match, prefix: string, quote: string, value: string) =>
      colorKey(value) === key ? `${prefix}${quote}${next}${quote}` : match,
    )
    .replace(DECLARATION, (match, prefix: string, value: string) => (colorKey(value) === key ? `${prefix}${next}` : match));
}
