import { intrinsicSize, parseSvg } from "@/lib/files/vector/svg-document";
import { formatNumber } from "@/lib/svg/svg-numbers";
import { serializeSvg } from "@/lib/svg/svg-serialize";

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const UNWRAPPED = new Set(["defs", "style", "title", "desc", "metadata"]);

export type SvgFlip = "horizontal" | "vertical";

type Box = { x: number; y: number; width: number; height: number };

const list = (...values: number[]) => values.map(formatNumber).join(" ");

export function prettifySvg(text: string) {
  return serializeSvg(parseSvg(text), true);
}

function viewBox(root: Element): Box {
  const parts = (root.getAttribute("viewBox") ?? "").trim().split(/[\s,]+/).map(Number);
  if (parts.length === 4 && parts.every(Number.isFinite) && parts[2] > 0 && parts[3] > 0) {
    const [x, y, width, height] = parts;
    return { x, y, width, height };
  }
  const size = intrinsicSize(root);
  return { x: 0, y: 0, ...size };
}

function wrapContent(root: Element, transform: string) {
  const group = root.ownerDocument.createElementNS(SVG_NAMESPACE, "g");
  group.setAttribute("transform", transform);
  for (const child of Array.from(root.childNodes)) {
    if (child.nodeType === Node.ELEMENT_NODE && UNWRAPPED.has((child as Element).localName)) continue;
    group.appendChild(child);
  }
  root.appendChild(group);
}

export function rotateSvg(text: string) {
  const root = parseSvg(text);
  const { x, y, width, height } = viewBox(root);
  wrapContent(root, `translate(${list(height, 0)}) rotate(90) translate(${list(-x, -y)})`);
  root.setAttribute("viewBox", list(0, 0, height, width));

  const widthAttribute = root.getAttribute("width");
  const heightAttribute = root.getAttribute("height");
  if (widthAttribute !== null && heightAttribute !== null) {
    root.setAttribute("width", heightAttribute);
    root.setAttribute("height", widthAttribute);
  } else {
    root.removeAttribute("width");
    root.removeAttribute("height");
  }
  return serializeSvg(root, true);
}

export function flipSvg(text: string, flip: SvgFlip) {
  const root = parseSvg(text);
  const { x, y, width, height } = viewBox(root);
  const matrix = flip === "horizontal" ? list(-1, 0, 0, 1, 2 * x + width, 0) : list(1, 0, 0, -1, 0, 2 * y + height);
  wrapContent(root, `matrix(${matrix})`);
  if (!root.hasAttribute("viewBox")) root.setAttribute("viewBox", list(x, y, width, height));
  return serializeSvg(root, true);
}
