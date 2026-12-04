export const SVG_MIME_TYPE = "image/svg+xml";

export const SVG_OUTPUTS = ["preview", "react", "react-native", "png", "data-uri"] as const;
export type SvgOutput = (typeof SVG_OUTPUTS)[number];

export const SVG_BACKGROUNDS = ["checker", "white", "light", "dark", "black"] as const;
export type SvgBackground = (typeof SVG_BACKGROUNDS)[number];

export const SVG_PANES = ["code", "preview"] as const;
export type SvgPane = (typeof SVG_PANES)[number];
