import { FileArchive, FileCode2, FolderOpen, Link2Off, ShieldCheck, type LucideIcon } from "lucide-react";
import { routes } from "@/config/site";

export type UtilityToolSlug = "link-cleaner" | "remove-personal-info" | "zip-files" | "unzip-files" | "svg-preview";

export type UtilityTool = {
  slug: UtilityToolSlug;
  href: string;
  dashboardHref: string;
  name: string;
  shortName: string;
  headline: string;
  description: string;
  icon: LucideIcon;
};

export const utilityTools: UtilityTool[] = [
  {
    slug: "link-cleaner",
    href: routes.linkCleaner,
    dashboardHref: routes.dashboardLinkCleaner,
    icon: Link2Off,
    name: "Link Cleaner",
    shortName: "Link Cleaner",
    headline: "Remove tracking from links before you share them.",
    description:
      "Paste links or a whole message to strip utm, fbclid, gclid, share codes and Amazon referral tags, and unwrap redirects. Runs in your browser.",
  },
  {
    slug: "remove-personal-info",
    href: routes.removePersonalInfo,
    dashboardHref: routes.dashboardRemovePersonalInfo,
    icon: ShieldCheck,
    name: "Remove Personal Info from Text",
    shortName: "Hide Personal Info",
    headline: "Hide emails, phone numbers and IDs in text before you share it.",
    description:
      "Mask emails, phone numbers, card numbers, Aadhaar, PAN, UPI IDs and IP addresses before you paste text anywhere. Runs in your browser.",
  },
  {
    slug: "zip-files",
    href: routes.zipFiles,
    dashboardHref: routes.dashboardZipFiles,
    icon: FileArchive,
    name: "ZIP Files",
    shortName: "ZIP Files",
    headline: "Put your files into one ZIP, right in your browser.",
    description: "Add any files, name the ZIP and save it, without installing anything. Everything stays on your device.",
  },
  {
    slug: "unzip-files",
    href: routes.unzipFiles,
    dashboardHref: routes.dashboardUnzipFiles,
    icon: FolderOpen,
    name: "Unzip Files",
    shortName: "Unzip Files",
    headline: "Open a ZIP and see every file inside.",
    description: "Unzip in your browser, search and preview the files, then save the ones you need. Everything stays on your device.",
  },
  {
    slug: "svg-preview",
    href: routes.svgPreview,
    dashboardHref: routes.dashboardSvgPreview,
    icon: FileCode2,
    name: "SVG Preview",
    shortName: "SVG Preview",
    headline: "View, edit and convert SVG online.",
    description:
      "Free SVG viewer and editor. Open an SVG file or paste code to see it live, optimize it, change colours, and convert SVG to React, JSX, PNG or a data URI.",
  },
];

export const utilityToolIconSrc = (slug: UtilityToolSlug) => `/icons/tools/${slug}.svg`;

export function getUtilityTool(slug: UtilityToolSlug) {
  return utilityTools.find((tool) => tool.slug === slug)!;
}
