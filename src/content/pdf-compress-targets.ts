import type { CompressTarget } from "@/config/compress-targets";
import { MAX_FILES_PER_BATCH } from "@/config/limits";
import { hindiPdfTargetFaq, hinglishPdfTargetFaq } from "@/content/hinglish-faqs";
import type { GuideBlock, SeoFaq, ToolStep } from "@/content/seo-pages/types";
import { inBrowser, passwordPdf, pdfGuides, pdfLimit } from "@/content/tool-guides";
import { toolPageCopy } from "@/content/tool-pages";

export const pdfCompressTargetGuides = pdfGuides;

export const pdfCompressTargetCopy = {
  links: { eyebrow: "Target sizes", title: "Compress a PDF to an exact size." },
  link: (size: string) => `PDF under ${size}`,
  name: toolPageCopy.pdfCompressTargetName,
  headline: (size: string) => `Compress a PDF to ${size}.`,
  description: (size: string) =>
    `Get a PDF under ${size} for exam forms, job portals and government uploads. The photos and scans inside are shrunk only as much as needed, and the file never leaves your device.`,
  title: (size: string) => `Compress PDF to ${size} Online Free`,
  metaDescription: (size: string) =>
    `Reduce a PDF to under ${size} for forms and portals. Free, in your browser, no upload or sign-up. Text stays sharp and document metadata is removed.`,
  keywords: (size: string, slug: string) => [
    `compress pdf to ${size}`,
    `compress pdf to ${slug}`,
    `pdf to ${slug}`,
    `reduce pdf size to ${size}`,
    `pdf size reducer ${slug}`,
    `pdf compressor ${slug}`,
    `compress pdf under ${size}`,
    `convert pdf to ${size}`,
    `pdf ko ${slug} me kaise kare`,
    `pdf ka size ${size} kaise kare`,
    `pdf size kam kare ${slug}`,
    `पीडीएफ को ${size} में कैसे करें`,
    `पीडीएफ का साइज ${size} कैसे करें`,
  ],
};

export const pdfCompressTargetIntros: Record<string, GuideBlock> = {
  "100kb": {
    heading: "100 KB for a page or two",
    paragraphs: [
      "100 KB is tight for a PDF. It suits one or two scanned pages, such as an ID card, a single certificate or a signed declaration. A long colour scan usually can't fit without small print turning soft.",
      "If your PDF has several pages, keep only the ones the form asks for with Organize PDF first, then compress. Scanning in greyscale also saves a lot, because colour scans of white paper waste kilobytes on tint and shadows.",
    ],
  },
  "200kb": {
    heading: "200 KB, a common document limit",
    paragraphs: [
      "Many exam, scholarship and government portals cap certificates, marksheets and ID proofs at 200 KB. Phone scanner apps often save each page as a large photo, which is why a three-page scan can weigh several megabytes.",
      "Those page photos are exactly what Pexlora shrinks. It tries the gentlest setting first and only lowers resolution further if the file still doesn't fit, so the scan stays as readable as the limit allows.",
    ],
  },
  "300kb": {
    heading: "300 KB keeps small print readable",
    paragraphs: [
      "300 KB gives scanned pages more room than the usual 200 KB cap. It's a good target for certificates and mark sheets with small text, stamps and signatures you need to keep legible.",
      "When a form allows 300 KB, aim for it rather than something smaller. The extra kilobytes go to the scanned pages, which is where fine print gets blurred first.",
    ],
  },
  "500kb": {
    heading: "500 KB for multi-page documents",
    paragraphs: [
      "A 500 KB limit usually means a document of several pages: an application with attachments, a few months of statements or a multi-page scan of a form you filled in by hand.",
      "PDFs exported from Word or a bank website are mostly text and are often under 500 KB already. Scans and PDFs full of photos are the ones that need compressing, and they shrink the most.",
    ],
  },
  "1mb": {
    heading: "When 1 MB is the limit",
    paragraphs: [
      "1 MB is a common cap on job portals, support tickets and online applications. A resume with a photo, a scanned set of documents or a brochure with pictures can easily go over it.",
      "At this size the change is usually hard to see. Photos inside keep most of their resolution, and text and vector graphics aren't touched at all.",
    ],
  },
  "2mb": {
    heading: "Getting a large PDF under 2 MB",
    paragraphs: [
      "2 MB suits long scans of ten or more pages, portfolios and reports with many photos. These files often come out of phone scanners or design apps at tens of megabytes.",
      "Pexlora shrinks the pictures inside until the whole PDF fits, so a large report can go through an upload form or an email limit without being split up.",
    ],
  },
};

export function pdfCompressTargetSteps({ label }: CompressTarget): ToolStep[] {
  return [
    { title: "Add your PDFs", body: `Choose up to ${MAX_FILES_PER_BATCH} PDF files from your phone or computer.` },
    { title: `Keep the ${label} target`, body: "The target is already set. Change it if your form asks for a different size." },
    { title: "Compress and save", body: `Each PDF is checked against ${label}. If one can't get there, you'll see the smallest size it reached.` },
  ];
}

export function pdfCompressTargetFaqs({ label }: CompressTarget): SeoFaq[] {
  return [
    {
      question: `How does Pexlora get a PDF under ${label}?`,
      answer: `It re-saves the photos and scanned pages inside the PDF at a lower resolution and quality, step by step, and keeps the gentlest setting that fits under ${label}. Text and vector drawings aren't changed.`,
    },
    {
      question: `What if my PDF can't reach ${label}?`,
      answer:
        "You get the smallest version Pexlora could make, with a note that the target wasn't met. PDFs made of text have few pictures to shrink. Remove pages you don't need with Organize PDF, or split the file into parts.",
    },
    {
      question: "Will the text stay readable?",
      answer:
        "Typed text stays sharp and selectable. In a scanned PDF the text is part of the picture, so a very small target can make small print soft. Open the result and check it before you upload.",
    },
    {
      question: `How do I compress a PDF to ${label} on my phone?`,
      answer: `Open this page in Chrome or Safari, tap the upload area and pick the PDF from Files or Downloads. The target is already ${label}, so tap Compress PDF, then save the file.`,
    },
    hinglishPdfTargetFaq(label),
    hindiPdfTargetFaq(label),
    inBrowser,
    passwordPdf,
    pdfLimit,
  ];
}
