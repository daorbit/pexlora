let context: CanvasRenderingContext2D | null = null;

function canvasContext() {
  context ??= document.createElement("canvas").getContext("2d");
  return context;
}

const hexPart = (value: number) => Math.round(value).toString(16).padStart(2, "0");

export function toHexColor(value: string) {
  const ctx = canvasContext();
  if (!ctx) return null;
  ctx.fillStyle = "#000000";
  ctx.fillStyle = value;
  const first = ctx.fillStyle;
  ctx.fillStyle = "#ffffff";
  ctx.fillStyle = value;
  if (ctx.fillStyle !== first) return null;
  if (first.startsWith("#")) return first;
  const channels = first.match(/[\d.]+/g)?.slice(0, 3).map(Number);
  return channels?.length === 3 ? `#${channels.map(hexPart).join("")}` : null;
}
