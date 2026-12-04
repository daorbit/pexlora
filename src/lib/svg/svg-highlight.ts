import { COLOR_PROPERTIES, usable } from "@/lib/svg/svg-colors";

export type SvgTokenKind = "tag" | "attr" | "value" | "punct" | "comment" | "text";

export type SvgToken = { kind: SvgTokenKind; text: string; color?: string };

const SPACE = /\s+/y;
const NAME = /[^\s=<>/"'?]+/y;

function matchAt(pattern: RegExp, text: string, index: number) {
  pattern.lastIndex = index;
  return pattern.exec(text)?.[0] ?? null;
}

function blockEnd(text: string, index: number, close: string) {
  const end = text.indexOf(close, index);
  return end < 0 ? text.length : end + close.length;
}

export function tokenizeSvg(text: string): SvgToken[] {
  const tokens: SvgToken[] = [];
  const push = (kind: SvgTokenKind, value: string, color?: string) => tokens.push({ kind, text: value, color });
  let index = 0;
  let inTag = false;
  let expectName = false;
  let attribute = "";

  while (index < text.length) {
    if (!inTag) {
      if (text.startsWith("<!--", index)) {
        const stop = blockEnd(text, index + 4, "-->");
        push("comment", text.slice(index, stop));
        index = stop;
      } else if (text[index] === "<") {
        const length = "/?!".includes(text[index + 1] ?? "") ? 2 : 1;
        push("punct", text.slice(index, index + length));
        index += length;
        inTag = true;
        expectName = true;
      } else {
        const next = text.indexOf("<", index);
        const stop = next < 0 ? text.length : next;
        push("text", text.slice(index, stop));
        index = stop;
      }
      continue;
    }

    const character = text[index];
    if (character === "<") {
      inTag = false;
      continue;
    }
    if (character === ">") {
      push("punct", ">");
      index += 1;
      inTag = false;
      continue;
    }
    if ((character === "/" || character === "?") && text[index + 1] === ">") {
      push("punct", `${character}>`);
      index += 2;
      inTag = false;
      continue;
    }
    if (character === '"' || character === "'") {
      const stop = blockEnd(text, index + 1, character);
      const raw = text.slice(index, stop);
      const inner = raw.slice(1, raw.endsWith(character) && raw.length > 1 ? -1 : undefined);
      const color = COLOR_PROPERTIES.has(attribute) && usable(inner) ? inner.trim() : undefined;
      push("value", raw, color);
      index = stop;
      continue;
    }
    if (character === "=") {
      push("punct", "=");
      index += 1;
      continue;
    }
    const space = matchAt(SPACE, text, index);
    if (space) {
      push("text", space);
      index += space.length;
      continue;
    }
    const name = matchAt(NAME, text, index);
    if (name) {
      if (expectName) {
        push("tag", name);
        expectName = false;
      } else {
        attribute = name.toLowerCase();
        push("attr", name);
      }
      index += name.length;
      continue;
    }
    push("text", character);
    index += 1;
  }

  return tokens;
}

export function highlightSvgLines(text: string): SvgToken[][] {
  const lines: SvgToken[][] = [[]];
  for (const token of tokenizeSvg(text)) {
    token.text.split("\n").forEach((part, index) => {
      if (index > 0) lines.push([]);
      if (part) lines[lines.length - 1].push({ ...token, text: part });
    });
  }
  return lines;
}
