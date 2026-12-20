import type { Metadata } from "next";
import { compressTargetPath, pdfCompressTargetPath, type CompressTarget } from "@/config/compress-targets";
import { pdfCompressTargetCopy } from "@/content/pdf-compress-targets";
import { conversionPath, type Conversion } from "@/config/conversions";
import { formPresetPath, type FormPreset } from "@/config/form-presets";
import { imagePdfPath, type ImagePdfVariant } from "@/config/image-pdf-variants";
import { getTextTool, type TextToolSlug } from "@/config/text-tools";
import { getWorkspaceTool, type WorkspaceToolSlug } from "@/config/tools";
import { getUtilityTool, type UtilityToolSlug } from "@/config/utility-tools";
import { utilityTitles } from "@/content/utility-tools";
import { formPresetCopy, toolPageCopy } from "@/content/tool-pages";
import {
  compressTargetLocalKeywords,
  formPresetLocalKeywords,
  textToolKeywords,
  toolKeywords,
  utilityToolKeywords,
} from "@/content/tool-keywords";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { seoPagePath, type SeoPage } from "@/content/seo-pages";

const toolTitles: Record<WorkspaceToolSlug, string> = {
  "remove-metadata": "Metadata Remover: Remove EXIF, GPS & AI Tags Free",
  "view-metadata": "Metadata Viewer: Check Photos, PDFs, Audio & Video",
  "edit-metadata": "EXIF Editor: Add Author & Copyright to Photos Free",
  "compress-image": "Compress Image Online: Reduce JPG & PNG Size",
  "resize-image": "Resize Image Online in Pixels or Percentage Free",
  "convert-format": "Image Converter: JPG, PNG, WebP & AVIF Online Free",
  "image-alt-text": "AI Alt Text Generator: Alt Text & SEO File Names",
  "heic-to-jpg": "HEIC to JPG Converter: Convert iPhone Photos Free",
  "form-photo": "Photo & Signature Resizer for Forms in KB",
  "photo-signature": "Merge Photo and Signature Online: Join Photo & Sign Free",
  "merge-pdf": "Merge PDF Online: Combine PDF Files Free",
  "split-pdf": "Split PDF Online: Separate PDF Pages Free",
  "rotate-pdf": "Rotate PDF Online: Turn PDF Pages and Save Free",
  "compress-pdf": "Compress PDF Online: Reduce PDF File Size Free",
  "sign-pdf": "Sign PDF Online: Draw or Type Your Signature Free",
  "jpg-to-pdf": "JPG to PDF Converter: Combine Images into One PDF",
  "pdf-to-jpg": "PDF to JPG Converter: PDF Pages to Images",
  "svg-to-image": "SVG to PNG Converter: SVG to PNG, JPG, WebP",
  "image-to-svg": "PNG to SVG Converter: Trace Images to Vector",
  "crop-image": "Crop Image Online: Square, 4:5, 9:16 & 16:9 Free",
  "change-dpi": "DPI Converter: Change Image DPI to 300 Online Free",
  "rotate-image": "Rotate Image Online: Rotate & Flip JPG, PNG Free",
  "image-watermark": "Watermark Images Online: Add Text to Photos Free",
  "shape-image": "Round Image Corners or Crop to a Circle Free",
  "image-palette": "Color Palette Generator from Image: Get Hex Codes",
  "passport-photo": "Passport Photo Maker: 4x6 & A4 Print Sheet",
  "organize-pdf": "Organize PDF: Delete & Reorder Pages Free",
  "pdf-page-numbers": "Add Page Numbers to PDF Online Free",
  "pdf-watermark": "Add Watermark to PDF Online: Text Watermark Free",
  "excel-to-pdf": "Excel to PDF Converter: XLSX & CSV to PDF",
  "pdf-to-excel": "PDF to Excel Converter: PDF Tables to XLSX",
  "word-to-pdf": "Word to PDF Converter: DOCX to PDF Online Free",
  "pdf-to-word": "PDF to Word Converter: PDF to Editable DOCX Free",
  "pdf-to-text": "PDF to Text Converter: Extract Text from PDF Free",
  "csv-to-excel": "CSV to Excel Converter: CSV to XLSX Online Free",
  "excel-to-csv": "Excel to CSV Converter: XLSX to UTF-8 CSV Free",
};

const textToolTitles: Record<TextToolSlug, string> = {
  "ai-text-detector": "AI Text Detector: Check if Text Is AI Free",
  "ai-humanizer": "AI Humanizer: Humanize AI Text Free",
};

export function textToolMetadata(slug: TextToolSlug): Metadata {
  const tool = getTextTool(slug);
  return pageMetadata(textToolTitles[slug], tool.description, tool.href, textToolKeywords[slug], { kind: "text", slug, name: tool.name });
}

export function utilityToolMetadata(slug: UtilityToolSlug): Metadata {
  const tool = getUtilityTool(slug);
  return pageMetadata(utilityTitles[slug], tool.description, tool.href, utilityToolKeywords[slug], {
    kind: "utility",
    slug,
    name: tool.name,
  });
}

export function seoPageMetadata(page: SeoPage): Metadata {
  return pageMetadata(page.title, page.description, seoPagePath(page), page.keywords, {
    kind: "guide",
    slug: page.slug,
    name: page.name,
  });
}

export function conversionMetadata(conversion: Conversion): Metadata {
  return pageMetadata(
    toolPageCopy.conversionTitle(conversion.from, conversion.toLabel),
    toolPageCopy.conversionMetaDescription(conversion.from, conversion.toLabel),
    conversionPath(conversion.slug),
    toolPageCopy.conversionKeywords(conversion.from, conversion.toLabel, conversion.slug),
    { kind: "convert", slug: conversion.slug, name: conversion.name },
  );
}

export function imagePdfMetadata(variant: ImagePdfVariant): Metadata {
  return pageMetadata(
    toolPageCopy.imagePdfTitle(variant.from),
    toolPageCopy.imagePdfMetaDescription(variant.from),
    imagePdfPath(variant.slug),
    toolPageCopy.imagePdfKeywords(variant.from),
    { kind: "image-pdf", slug: variant.slug, name: toolPageCopy.imagePdfName(variant.from) },
  );
}

export function compressTargetMetadata(target: CompressTarget): Metadata {
  return pageMetadata(
    toolPageCopy.compressTargetTitle(target.label, target.slug),
    toolPageCopy.compressTargetMetaDescription(target.label, target.slug),
    compressTargetPath(target.slug),
    [...toolPageCopy.compressTargetKeywords(target.label, target.slug), ...compressTargetLocalKeywords(target.label, target.slug)],
    { kind: "compress-to", slug: target.slug, name: toolPageCopy.compressTargetName(target.label) },
  );
}

export function pdfCompressTargetMetadata(target: CompressTarget): Metadata {
  return pageMetadata(
    pdfCompressTargetCopy.title(target.label),
    pdfCompressTargetCopy.metaDescription(target.label),
    pdfCompressTargetPath(target.slug),
    pdfCompressTargetCopy.keywords(target.label, target.slug),
    { kind: "compress-pdf-to", slug: target.slug, name: pdfCompressTargetCopy.name(target.label) },
  );
}

export function toolMetadata(slug: WorkspaceToolSlug): Metadata {
  const tool = getWorkspaceTool(slug);
  return pageMetadata(toolTitles[slug], tool.description, tool.href, toolKeywords[slug], { kind: "tool", slug, name: tool.name });
}

export function formPresetMetadata(preset: FormPreset): Metadata {
  return pageMetadata(
    formPresetCopy.title(preset),
    formPresetCopy.metaDescription(preset),
    formPresetPath(preset.slug),
    [...formPresetCopy.keywords(preset), ...formPresetLocalKeywords(preset.name)],
    { kind: "form", slug: preset.slug, name: preset.name },
  );
}
