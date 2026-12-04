const INDENT = "  ";

export const TEXT_ELEMENTS = new Set(["text", "tspan", "textPath", "style", "script", "title", "desc"]);

const escapeText = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeAttribute = (value: string) => escapeText(value).replace(/"/g, "&quot;");

export const isElement = (node: Node): node is Element => node.nodeType === Node.ELEMENT_NODE;
const isText = (node: Node): node is Text => node.nodeType === Node.TEXT_NODE;
const isCdata = (node: Node) => node.nodeType === Node.CDATA_SECTION_NODE;
const isComment = (node: Node) => node.nodeType === Node.COMMENT_NODE;
const isBlank = (node: Node) => isText(node) && !node.data.trim();

function attributes(element: Element) {
  return Array.from(element.attributes, (attribute) => ` ${attribute.name}="${escapeAttribute(attribute.value)}"`).join("");
}

function inline(node: Node, keepBlank: boolean): string {
  if (isText(node)) return escapeText(node.data);
  if (isCdata(node)) return `<![CDATA[${(node as CDATASection).data}]]>`;
  if (isComment(node)) return `<!--${(node as Comment).data}-->`;
  if (!isElement(node)) return "";

  const keep = keepBlank || TEXT_ELEMENTS.has(node.localName);
  const children = Array.from(node.childNodes).filter((child) => keep || !isBlank(child));
  if (!children.length) return `<${node.tagName}${attributes(node)}/>`;
  return `<${node.tagName}${attributes(node)}>${children.map((child) => inline(child, keep)).join("")}</${node.tagName}>`;
}

function block(element: Element, depth: number): string {
  const pad = INDENT.repeat(depth);
  const children = Array.from(element.childNodes).filter((child) => !isBlank(child));
  const hasText = children.some((child) => isText(child) || isCdata(child));

  if (!children.length || hasText || TEXT_ELEMENTS.has(element.localName)) return pad + inline(element, false);

  const lines = children.map((child) =>
    isElement(child) ? block(child, depth + 1) : `${pad}${INDENT}${inline(child, false)}`,
  );
  return [`${pad}<${element.tagName}${attributes(element)}>`, ...lines, `${pad}</${element.tagName}>`].join("\n");
}

export function serializeSvg(root: Element, pretty: boolean) {
  return pretty ? `${block(root, 0)}\n` : inline(root, false);
}
