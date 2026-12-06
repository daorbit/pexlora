import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const SEO_TITLE_MAX = 60;
export const SEO_DESCRIPTION_MAX = 160;

const titleSuffix = ` | ${siteConfig.name}`;

export function fitTitle(title: string): NonNullable<Metadata["title"]> {
  return title.length + titleSuffix.length <= SEO_TITLE_MAX ? title : { absolute: title };
}

export function fitDescription(description: string) {
  if (description.length <= SEO_DESCRIPTION_MAX) return description;
  const cut = description.slice(0, SEO_DESCRIPTION_MAX - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : cut.length).replace(/[,;:.\s]+$/, "")}…`;
}
