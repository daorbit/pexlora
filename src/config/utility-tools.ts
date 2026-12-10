import { FileArchive, FileCode2, FolderOpen, IdCard, Link2Off, ScanFace, ShieldCheck, type LucideIcon } from "lucide-react";
import { AI_NAME } from "@/config/brand";
import { routes } from "@/config/site";
import type { ToolCategory } from "@/config/tools";

export type UtilityToolSlug = "link-cleaner" | "remove-personal-info" | "zip-files" | "unzip-files" | "svg-preview" | "form-kit" | "exam-photo-checker";

export type UtilityTool = {
  slug: UtilityToolSlug;
  href: string;
  dashboardHref: string;
  name: string;
  shortName: string;
  headline: string;
  description: string;
  icon: LucideIcon;
  category?: ToolCategory;
  after?: string;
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
  {
    slug: "form-kit",
    href: routes.formKit,
    dashboardHref: routes.dashboardFormKit,
    icon: IdCard,
    category: "image",
    after: "form-photo",
    name: "Exam Form Kit",
    shortName: "Form Kit",
    headline: "Paste the notice. Get every upload at the right size.",
    description: `Paste the upload rules from an exam or job notice. ${AI_NAME} reads the sizes, then your photo, signature, thumb and declaration are resized on your device.`,
  },
  {
    slug: "exam-photo-checker",
    href: routes.photoChecker,
    dashboardHref: routes.dashboardPhotoChecker,
    icon: ScanFace,
    category: "image",
    after: "form-photo",
    name: "Exam Photo Checker",
    shortName: "Photo Checker",
    headline: "Check your form photo before you upload it.",
    description:
      "See if a photo or signature fits an exam form: pixel size, KB, file type, background and ink. Fix it in one tap. Runs on your device.",
  },
];

export const utilityCategory = (tool: UtilityTool): ToolCategory => tool.category ?? "utility";

export const utilityToolIconSrc = (slug: UtilityToolSlug) => `/icons/tools/${slug}.svg`;

export function getUtilityTool(slug: UtilityToolSlug) {
  return utilityTools.find((tool) => tool.slug === slug)!;
}
