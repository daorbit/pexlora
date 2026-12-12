import { company } from "@/config/company";
import {
  compressTargetPath,
  compressTargets,
  featuredPdfCompressTargets,
  pdfCompressTargetPath,
} from "@/config/compress-targets";
import { legalDocuments } from "@/content/legal";
import { conversionPath, popularConversions } from "@/config/conversions";
import { FOOTER_FORM_PRESET_SLUGS, formPresetPath, getFormPreset } from "@/config/form-presets";
import { toolPageCopy } from "@/content/tool-pages";
import { routes } from "@/config/site";
import { allToolsHref, compressTargetHubKey, hubItemsIn, pdfCompressTargetHubKey, type HubCategory } from "@/config/tool-hub";
import { seoPagePath, seoPagesIn, type SeoPage } from "@/content/seo-pages";

const pageLinks = (pages: SeoPage[]) => pages.map((page) => ({ label: page.name, href: seoPagePath(page) }));

const ownColumnKeys = new Set([compressTargetHubKey, pdfCompressTargetHubKey, ...popularConversions.map((conversion) => conversion.slug)]);

const footerToolGroups: { title: string; category: HubCategory }[] = [
  { title: "Metadata tools", category: "metadata" },
  { title: "Image tools", category: "image" },
  { title: "PDF tools", category: "pdf" },
  { title: "File converters", category: "convert" },
  { title: "AI tools", category: "ai" },
  { title: "Utilities", category: "utility" },
];

export const footerCopy = {
  title: "Your files. Your privacy.",
  description: "Remove hidden metadata, then compress, resize and convert your images. We don't keep your files.",
  legal: "We remove metadata only, not pixel watermarks.",
  productOf: `A product of ${company.legalName}`,
  darkMode: "Dark mode",
};

export const footerLegalLinks = legalDocuments.map((doc) => ({ label: doc.title, href: doc.path }));

export const footerColumns = [
  ...footerToolGroups.map(({ title, category }) => ({
    title,
    links: hubItemsIn(category)
      .filter((item) => !ownColumnKeys.has(item.key))
      .map((item) => ({ label: item.name, href: item.href })),
  })),
  {
    title: "Convert images",
    links: popularConversions.map((conversion) => ({ label: conversion.name, href: conversionPath(conversion.slug) })),
  },
  {
    title: "Compress to size",
    links: [
      ...compressTargets.map((target) => ({
        label: toolPageCopy.compressTargetName(target.label),
        href: compressTargetPath(target.slug),
      })),
      ...featuredPdfCompressTargets.map((target) => ({
        label: toolPageCopy.pdfCompressTargetName(target.label),
        href: pdfCompressTargetPath(target.slug),
      })),
    ],
  },
  {
    title: "Exam and ID photos",
    links: FOOTER_FORM_PRESET_SLUGS.flatMap((slug) => {
      const preset = getFormPreset(slug);
      return preset ? [{ label: preset.name, href: formPresetPath(preset.slug) }] : [];
    }),
  },
  { title: "AI cleaners", links: pageLinks(seoPagesIn("ai")) },
  {
    title: "Privacy and file types",
    links: pageLinks([...seoPagesIn("viewers"), ...seoPagesIn("privacy"), ...seoPagesIn("formats")]),
  },
  {
    title: "Product",
    links: [
      { label: "All tools", href: allToolsHref() },
      { label: "How it works", href: "/#how-it-works" },
      { label: "How we handle files", href: routes.fileHandling },
      { label: "What is metadata?", href: "/#learn" },
      { label: "Pricing", href: routes.pricing },
      { label: "Blog", href: routes.blog },
      { label: "What's new", href: routes.changelog },
      { label: "Reviews", href: routes.reviews },
      { label: "FAQ", href: routes.faq },
      { label: "About", href: routes.about },
      { label: "Brand kit", href: routes.brand },
      { label: "Contact", href: routes.contact },
    ],
  },
];
