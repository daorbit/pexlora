import { SVG_PREVIEW_MAX_MB } from "@/config/limits";
import type { SvgBackground, SvgOutput, SvgPane } from "@/config/svg-preview";
import type { SvgFlip } from "@/lib/svg/svg-format";
import type { DataUriEncoding } from "@/lib/svg/svg-data-uri";

export const svgPreviewCopy = {
  codeLabel: "SVG code",
  previewLabel: "Preview",
  paneLabel: "Show",
  panes: { code: "Code", preview: "Preview" } satisfies Record<SvgPane, string>,
  cursor: (line: number, column: number) => `Line ${line}:${column}`,
  emptyTitle: "Paste SVG code or open a file",
  emptyNote: `SVG files up to ${SVG_PREVIEW_MAX_MB} MB. Everything stays in your browser.`,
  paste: "Paste Code",
  upload: "Open SVG",
  sample: "Try a sample",
  pasteFailed: "Your browser blocked pasting. Press Ctrl+V or Cmd+V in the editor.",
  wrap: "Wrap",
  clear: "Clear",
  cleared: "Code cleared",
  copy: "Copy",
  download: "Download",
  rotate: "Rotate 90°",
  flips: { horizontal: "Flip horizontally", vertical: "Flip vertically" } satisfies Record<SvgFlip, string>,
  colors: "Colours",
  colorsLabel: (count: number) => `${count} ${count === 1 ? "colour" : "colours"}`,
  noColors: "No fill or stroke colours found.",
  changeColor: (value: string) => `Change ${value}`,
  size: (width: string, height: string) => `${width} × ${height} px`,
  optimize: "Optimize",
  optimized: (saved: number) => (saved > 0 ? `Saved ${saved}%` : "Already optimized"),
  savedPercent: (saved: number) => `−${saved}%`,
  prettify: "Prettify",
  invalid: "This SVG has an error, so it can't be shown.",
  invalidAction: "Fix the code to update the preview.",
  notSvg: "That isn't an SVG file. Pick a file ending in .svg.",
  tooLarge: `SVG files can be up to ${SVG_PREVIEW_MAX_MB} MB.`,
  outputsLabel: "Output",
  outputs: {
    preview: "Preview",
    react: "React",
    "react-native": "React Native",
    png: "PNG",
    "data-uri": "Data URI",
  } satisfies Record<SvgOutput, string>,
  backgroundsLabel: "Preview background",
  backgrounds: {
    checker: "Transparent",
    white: "White",
    light: "Light grey",
    dark: "Dark grey",
    black: "Black",
  } satisfies Record<SvgBackground, string>,
  zoomOut: "Zoom out",
  zoomIn: "Zoom in",
  zoomReset: "Actual size",
  fit: "Fit to view",
  zoom: (percent: number) => `${percent}%`,
  encodingLabel: "Encoding",
  encodings: { url: "URL-encoded", base64: "Base64" } satisfies Record<DataUriEncoding, string>,
  dataUri: "Data URI",
  css: "CSS background",
  reactNote: "A typed React component. Props such as className and width pass through to the svg.",
  nativeNote: "Uses react-native-svg. Titles, styles and elements it doesn't support are left out.",
  pngFormat: "Format",
  pngSize: "Size",
  pngSave: (format: string) => `Save ${format}`,
  pngFailed: "This SVG couldn't be drawn. It may use features browsers don't support.",
  pngNote: "Converting many files at once?",
  pngLink: "Use SVG to PNG",
  privacy: "Files are read in your browser and never uploaded.",
  copied: "Copied",
  fileName: "image.svg",
};

export const svgSampleName = "pexlora.svg";

export type MarkShape = {
  id: string;
  d: string;
  from: [number, number];
  to: [number, number];
  stops: { offset: number; color: string }[];
};

export const pexloraMarkViewBox = "0 0 512 512";

export const pexloraMark: MarkShape[] = [
  {
    id: "pexlora-body",
    d: "M262 186C340 171 440 140 472 72V212C472 285 412 340 338 345L262 350Z",
    from: [262, 345],
    to: [472, 70],
    stops: [
      { offset: 0, color: "#3a2ff0" },
      { offset: 1, color: "#0a6cff" },
    ],
  },
  {
    id: "pexlora-top",
    d: "M92 246V152C92 78 152 18 226 18H458C466 18 472 24 472 32V72C440 140 340 171 262 186C182 201 122 216 92 246Z",
    from: [92, 245],
    to: [472, 18],
    stops: [
      { offset: 0, color: "#b49cfb" },
      { offset: 0.45, color: "#5a7cf8" },
      { offset: 1, color: "#6fe6fb" },
    ],
  },
  {
    id: "pexlora-leaf",
    d: "M40 334C40 264 98 214 172 201L262 186V350C262 420 206 462 132 478L52 494C46 495 40 490 40 484Z",
    from: [262, 190],
    to: [40, 480],
    stops: [
      { offset: 0, color: "#6a35f0" },
      { offset: 1, color: "#c98af9" },
    ],
  },
];

const gradientLines = ({ id, from, to, stops }: MarkShape) => [
  `    <linearGradient id="${id}" x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}" gradientUnits="userSpaceOnUse">`,
  ...stops.map((stop) => `      <stop offset="${stop.offset}" stop-color="${stop.color}"/>`),
  "    </linearGradient>",
];

export const svgSample = [
  `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="${pexloraMarkViewBox}" fill="none">`,
  "  <title>Pexlora</title>",
  "  <defs>",
  ...pexloraMark.flatMap(gradientLines),
  "  </defs>",
  ...pexloraMark.map((shape) => `  <path d="${shape.d}" fill="url(#${shape.id})"/>`),
  "</svg>",
  "",
].join("\n");
