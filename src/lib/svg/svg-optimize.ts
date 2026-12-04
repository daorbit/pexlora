import { parseSvg } from "@/lib/files/vector/svg-document";
import { roundNumbers, tidyList, tidyPathData } from "@/lib/svg/svg-numbers";
import { isElement, serializeSvg } from "@/lib/svg/svg-serialize";

const XMLNS = "http://www.w3.org/2000/xmlns/";
const XLINK = "http://www.w3.org/1999/xlink";

const EDITOR_NAMESPACES = new Set([
  "http://www.inkscape.org/namespaces/inkscape",
  "http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd",
  "http://www.bohemiancoding.com/sketch/ns",
  "http://www.serif.com/",
  "http://ns.adobe.com/AdobeIllustrator/10.0/",
  "http://ns.adobe.com/AdobeSVGViewerExtensions/3.0/",
  "http://ns.adobe.com/Extensibility/1.0/",
  "http://ns.adobe.com/Graphs/1.0/",
  "http://ns.adobe.com/SaveForWeb/1.0/",
  "http://ns.adobe.com/Variables/1.0/",
  "http://ns.adobe.com/ImageReplacement/1.0/",
  "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  "http://creativecommons.org/ns#",
  "http://purl.org/dc/elements/1.1/",
]);

const REMOVED_ELEMENTS = new Set(["metadata"]);
const REMOVED_ATTRIBUTES = new Set(["version", "enable-background", "baseProfile"]);
const PATH_ATTRIBUTES = new Set(["d"]);
const LIST_ATTRIBUTES = new Set(["points", "viewBox", "transform", "gradientTransform", "patternTransform"]);
const NUMBER_ATTRIBUTES = new Set([
  "x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry", "fx", "fy",
  "width", "height", "stroke-width", "offset", "opacity", "fill-opacity", "stroke-opacity", "stroke-miterlimit",
]);

function descendants(root: Element) {
  return Array.from(root.getElementsByTagName("*"));
}

function removeComments(root: Element) {
  const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_COMMENT);
  const comments: Node[] = [];
  while (walker.nextNode()) comments.push(walker.currentNode);
  comments.forEach((comment) => comment.parentNode?.removeChild(comment));
}

function removeEditorData(root: Element) {
  for (const element of descendants(root)) {
    if (REMOVED_ELEMENTS.has(element.localName) || EDITOR_NAMESPACES.has(element.namespaceURI ?? "")) element.remove();
  }
  for (const element of [root, ...descendants(root)]) {
    for (const attribute of Array.from(element.attributes)) {
      const editorAttribute = EDITOR_NAMESPACES.has(attribute.namespaceURI ?? "");
      const editorDeclaration = attribute.namespaceURI === XMLNS && EDITOR_NAMESPACES.has(attribute.value);
      if (editorAttribute || editorDeclaration || REMOVED_ATTRIBUTES.has(attribute.name)) element.removeAttributeNode(attribute);
    }
  }
}

function removeUnusedXlink(root: Element) {
  const usesXlink = [root, ...descendants(root)].some((element) =>
    Array.from(element.attributes).some((attribute) => attribute.namespaceURI === XLINK),
  );
  if (!usesXlink) root.removeAttributeNS(XMLNS, "xlink");
}

function tidyAttributes(root: Element) {
  for (const element of [root, ...descendants(root)]) {
    for (const attribute of Array.from(element.attributes)) {
      if (PATH_ATTRIBUTES.has(attribute.name)) attribute.value = tidyPathData(attribute.value);
      else if (LIST_ATTRIBUTES.has(attribute.name)) attribute.value = tidyList(roundNumbers(attribute.value));
      else if (NUMBER_ATTRIBUTES.has(attribute.name)) attribute.value = roundNumbers(attribute.value.trim());
    }
  }
}

function removeEmptyGroups(root: Element) {
  for (const element of descendants(root).reverse()) {
    if (element.localName !== "g" && element.localName !== "defs") continue;
    const children = Array.from(element.childNodes).filter((child) => isElement(child) || child.textContent?.trim());
    if (!children.length) element.remove();
    else if (element.localName === "g" && !element.attributes.length) element.replaceWith(...Array.from(element.childNodes));
  }
}

export function optimizeSvg(text: string) {
  const root = parseSvg(text);
  removeComments(root);
  removeEditorData(root);
  removeUnusedXlink(root);
  tidyAttributes(root);
  removeEmptyGroups(root);
  return serializeSvg(root, false);
}
