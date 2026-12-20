import { AI_NAME } from "@/config/brand";
import { routes, siteConfig } from "@/config/site";

export type ChangeType = "new" | "improved" | "fixed";

export type Change = { type: ChangeType; text: string; href?: string };

export type ChangelogEntry = { date: string; title: string; changes: Change[] };

export const changelogCopy = {
  metaTitle: `What's New in ${siteConfig.name}`,
  description: `Every new tool, improvement and fix in ${siteConfig.name}, newest first, with links to try each one for images, PDFs and documents.`,
  eyebrow: "Changelog",
  title: "What's new in",
  highlight: `${siteConfig.name}.`,
  lead: "New tools, improvements and fixes, newest first. We ship small updates most days.",
  types: { new: "New", improved: "Improved", fixed: "Fixed" } satisfies Record<ChangeType, string>,
  open: "Open",
  badge: "New",
  badgeLabel: "See what's new",
};

export const changelog: ChangelogEntry[] = [
  {
    date: "2026-12-20",
    title: "Smoother to use",
    changes: [
      { type: "improved", text: "The homepage is shorter: the upload box sits higher and the tool list is easier to scan." },
      { type: "improved", text: "The Download button now confirms when your file is saved." },
      { type: "improved", text: "Messages stay open while you point at them, so there is time to press Undo." },
      { type: "improved", text: "Tabs, steps, questions and file details now move smoothly instead of jumping." },
    ],
  },
  {
    date: "2026-12-10",
    title: "Exam Form Kit and Photo Checker",
    changes: [
      {
        type: "new",
        text: `Paste the upload rules from an exam notice and ${AI_NAME} reads the sizes. Then add your photo, signature, thumb and declaration and save them all at the right size.`,
        href: routes.formKit,
      },
      {
        type: "new",
        text: "Exam Photo Checker: see if a photo or signature fits a form's size, KB, file type and background, then fix it in one tap.",
        href: routes.photoChecker,
      },
    ],
  },
  {
    date: "2026-12-06",
    title: "Small things that save clicks",
    changes: [
      { type: "new", text: "Rename a finished file before you save it. Tap the pencil next to its name." },
      { type: "new", text: "On Android, share a result straight to WhatsApp, Gmail or any app." },
      { type: "new", text: "On a computer, copy a finished image and paste it straight into a chat or document." },
      { type: "improved", text: "Each tool remembers the settings you used last time on this device." },
      { type: "improved", text: "Drop areas now show that you can paste images with Ctrl V." },
    ],
  },
  {
    date: "2026-12-06",
    title: "Find your tools faster",
    changes: [
      { type: "new", text: "Search all tools right on the homepage. Type what you want to do, like “make photo smaller” or “join PDFs”.", href: "/#all-tools" },
      { type: "new", text: "On phones, a bottom bar takes you home, to all tools, to search or to your account in one tap." },
      { type: "improved", text: "Search understands everyday words and small typos, and shows your recent tools before you type." },
    ],
  },
  {
    date: "2026-12-04",
    title: "Compress a PDF to an exact size",
    changes: [
      { type: "new", text: "Compress PDF now has a Target Size option that gets a PDF under 200 KB, 500 KB or any size you need.", href: routes.compressPdf },
      { type: "new", text: "Ready-made pages for 100 KB, 200 KB, 300 KB, 500 KB, 1 MB and 2 MB.", href: `${routes.compressPdfTo}/200kb` },
    ],
  },
  {
    date: "2026-11-30",
    title: "Guides for Android, Mac and AI videos",
    changes: [
      { type: "new", text: "How to remove metadata and location from photos on Android.", href: "/remove-metadata-from-photo-android" },
      { type: "new", text: "How to remove metadata from photos on a Mac, with the built-in options explained.", href: "/remove-metadata-from-photo-mac" },
      { type: "new", text: "Remove C2PA credentials and AI tags from Sora, Veo and other AI videos.", href: "/remove-ai-metadata-from-video" },
    ],
  },
  {
    date: "2026-11-26",
    title: "All reviews in one place",
    changes: [
      { type: "new", text: "A reviews page with every comment people chose to share and the average rating.", href: routes.reviews },
    ],
  },
  {
    date: "2026-11-24",
    title: "Unzip has its own page",
    changes: [
      { type: "new", text: "Unzip Files: search the files inside a ZIP and preview them before you save.", href: routes.unzipFiles },
      { type: "improved", text: "Every tool, converter and guide has a new icon that shows what it does." },
      { type: "new", text: "Rate any tool after you use it, with an optional comment." },
      { type: "improved", text: "ZIP Files now uses the full-width workspace, with the same steps as the other tools.", href: routes.zipFiles },
    ],
  },
  {
    date: "2026-11-23",
    title: "Better size guides",
    changes: [
      { type: "new", text: "Tested results on compress-to-size pages, showing how photos look at each KB limit.", href: `${routes.compressTo}/30kb` },
      { type: "new", text: "A size table on every form preset, and a longer guide for PAN photos.", href: `${routes.formPhoto}/pan-card-photo` },
      { type: "improved", text: "The Instagram AI info guide now covers posts, Reels and Stories.", href: "/remove-ai-info-label-instagram" },
    ],
  },
  {
    date: "2026-11-22",
    title: "Clearer sign-in and better link previews",
    changes: [
      { type: "new", text: "A page that shows where every tool processes your files.", href: routes.fileHandling },
      { type: "new", text: "Links to a tool page now show that tool's own preview image when shared." },
      { type: "new", text: "A brand kit with logo downloads and colours.", href: routes.brand },
      { type: "improved", text: "Sign in and Create Account are one screen each, with Google at the top.", href: routes.signIn },
      { type: "improved", text: "Smaller, easier-to-read headlines on the homepage and tool pages." },
    ],
  },
  {
    date: "2026-11-20",
    title: "About page and new exam presets",
    changes: [
      { type: "new", text: `An About page explaining who builds ${siteConfig.name} and how it is funded.`, href: routes.about },
      { type: "new", text: "Photo and signature presets for JEE, CUET and SBI forms.", href: routes.formPhoto },
      { type: "improved", text: "Answers in Hindi and Hinglish on the photo tools." },
    ],
  },
  {
    date: "2026-11-19",
    title: "Google Drive, Dropbox and links",
    changes: [
      { type: "new", text: "Add files from Google Drive and save results back to Drive." },
      { type: "new", text: "Add files from Dropbox or from a link." },
      { type: "improved", text: "Every tool now shows three clear steps: add files, choose settings, save." },
      { type: "fixed", text: "Long text in the sign-out confirmation no longer overflows on small phones." },
    ],
  },
  {
    date: "2026-11-18",
    title: "AI writing tools and everyday utilities",
    changes: [
      { type: "improved", text: "The AI Text Detector now marks the sentences that read as AI.", href: routes.aiDetector },
      { type: "new", text: `The AI Humanizer is back, with a live human score from ${AI_NAME}.`, href: routes.humanizer },
      { type: "new", text: "Change DPI for print without touching the pixels.", href: routes.changeDpi },
      { type: "new", text: "Link Cleaner, Remove Personal Info from text, and ZIP files.", href: routes.linkCleaner },
      { type: "new", text: "Word, Excel and CSV converters with tables and formatting.", href: routes.wordToPdf },
      { type: "new", text: "The blog, with guides on metadata and privacy.", href: routes.blog },
      { type: "improved", text: "A redesigned image converter and PDF tools." },
    ],
  },
  {
    date: "2026-11-17",
    title: "PDF tools, HEIC and SVG",
    changes: [
      { type: "new", text: "Merge, split, rotate and convert PDFs in your browser.", href: routes.mergePdf },
      { type: "new", text: "HEIC to JPG for iPhone photos.", href: routes.heicToJpg },
      { type: "new", text: "SVG to PNG, and PNG to SVG tracing for logos and icons.", href: routes.svgToImage },
      { type: "new", text: "Crop images to square, 4:5, 9:16 and more.", href: routes.cropImage },
      { type: "new", text: "Photo and signature resizer for exam and job forms.", href: routes.formPhoto },
      { type: "improved", text: "Preview every result, including PDFs and ZIPs, before you save it." },
    ],
  },
  {
    date: "2026-11-16",
    title: `${siteConfig.name} launches`,
    changes: [
      { type: "new", text: "Remove metadata, view metadata and edit EXIF in one place.", href: routes.removeMetadata },
      { type: "new", text: "Compress, resize and convert images, including compress to an exact size.", href: routes.compress },
      { type: "new", text: "Pro passes: a one-time payment for higher limits, no subscription.", href: routes.pricing },
    ],
  },
];

export const latestChangelogDate = changelog[0].date;
