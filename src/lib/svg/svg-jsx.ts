import { parseSvg } from "@/lib/files/vector/svg-document";
import { isElement } from "@/lib/svg/svg-serialize";

export type JsxTarget = "react" | "react-native";

const INDENT = "  ";
const BODY_DEPTH = 2;

const SPECIAL_PROPS: Record<string, string> = {
  class: "className",
  for: "htmlFor",
  "xlink:href": "xlinkHref",
  "xml:space": "xmlSpace",
  "xml:lang": "xmlLang",
  "xmlns:xlink": "xmlnsXlink",
};

const NATIVE_ELEMENTS: Record<string, string> = {
  svg: "Svg",
  g: "G",
  path: "Path",
  circle: "Circle",
  ellipse: "Ellipse",
  line: "Line",
  polygon: "Polygon",
  polyline: "Polyline",
  rect: "Rect",
  text: "Text",
  tspan: "TSpan",
  textPath: "TextPath",
  defs: "Defs",
  use: "Use",
  symbol: "Symbol",
  image: "Image",
  linearGradient: "LinearGradient",
  radialGradient: "RadialGradient",
  stop: "Stop",
  clipPath: "ClipPath",
  mask: "Mask",
  pattern: "Pattern",
  marker: "Marker",
};

const NATIVE_DROPPED_PROPS = new Set(["class", "xmlns", "xmlns:xlink", "xml:space", "style"]);

const camelCase = (name: string) => name.replace(/[:-]([a-z])/g, (_, letter: string) => letter.toUpperCase());

function propName(name: string, target: JsxTarget) {
  if (target === "react-native") {
    if (NATIVE_DROPPED_PROPS.has(name)) return null;
    if (name === "xlink:href") return "href";
  }
  if (SPECIAL_PROPS[name]) return SPECIAL_PROPS[name];
  if (/^(data|aria)-/.test(name)) return name;
  if (name.includes(":")) return null;
  return camelCase(name);
}

function styleObject(css: string) {
  const entries = css
    .split(";")
    .map((declaration) => declaration.split(/:([\s\S]*)/).map((part) => part.trim()))
    .filter(([key, value]) => key && value)
    .map(([key, value]) => `${key.startsWith("--") ? JSON.stringify(key) : camelCase(key)}: ${JSON.stringify(value)}`);
  return `{{ ${entries.join(", ")} }}`;
}

function propValue(value: string) {
  return /["\\\n{}]/.test(value) ? `{${JSON.stringify(value)}}` : `"${value}"`;
}

function props(element: Element, target: JsxTarget) {
  return Array.from(element.attributes).flatMap((attribute) => {
    const name = propName(attribute.name, target);
    if (!name) return [];
    return name === "style" ? [`style=${styleObject(attribute.value)}`] : [`${name}=${propValue(attribute.value)}`];
  });
}

function elementName(element: Element, target: JsxTarget) {
  if (element.tagName.includes(":")) return null;
  return target === "react-native" ? (NATIVE_ELEMENTS[element.localName] ?? null) : element.tagName;
}

function convert(element: Element, target: JsxTarget, depth: number, used: Set<string>, root = false): string[] {
  const name = elementName(element, target);
  if (!name) return [];
  used.add(name);

  const pad = INDENT.repeat(depth);
  const attributes = [...props(element, target), ...(root ? ["{...props}"] : [])];
  const open = `${pad}<${name}${attributes.length ? ` ${attributes.join(" ")}` : ""}`;
  const children = Array.from(element.childNodes).flatMap((child) => {
    if (isElement(child)) return convert(child, target, depth + 1, used);
    const text = child.nodeType === Node.TEXT_NODE || child.nodeType === Node.CDATA_SECTION_NODE ? child.textContent?.trim() : "";
    return text ? [`${pad}${INDENT}{${JSON.stringify(text)}}`] : [];
  });

  if (!children.length) return [`${open} />`];
  return [`${open}>`, ...children, `${pad}</${name}>`];
}

export function componentName(fileName: string | null) {
  const base = (fileName ?? "").replace(/\.svg$/i, "");
  const words = base.match(/[a-z0-9]+/gi) ?? [];
  const pascal = words.map((word) => word[0].toUpperCase() + word.slice(1)).join("");
  if (!pascal) return "SvgImage";
  return /^\d/.test(pascal) ? `Svg${pascal}` : pascal;
}

export function svgToJsx(text: string, target: JsxTarget, name: string) {
  const used = new Set<string>();
  const body = convert(parseSvg(text), target, BODY_DEPTH, used, true).join("\n");

  if (target === "react") {
    return [
      `import type { SVGProps } from "react";`,
      "",
      `export default function ${name}(props: SVGProps<SVGSVGElement>) {`,
      `${INDENT}return (`,
      body,
      `${INDENT});`,
      "}",
      "",
    ].join("\n");
  }

  const named = [...used].filter((component) => component !== "Svg").sort();
  return [
    `import Svg${named.length ? `, { ${named.join(", ")} }` : ""} from "react-native-svg";`,
    `import type { SvgProps } from "react-native-svg";`,
    "",
    `export default function ${name}(props: SvgProps) {`,
    `${INDENT}return (`,
    body,
    `${INDENT});`,
    "}",
    "",
  ].join("\n");
}
