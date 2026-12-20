import { AI_NAME } from "@/config/brand";
import {
  DAILY_LIMITS,
  FILE_SIZE_LIMITS_MB,
  MAX_FILES_PER_BATCH,
  MAX_RESIZE_DIMENSION,
  SERVER_IMAGE_SIZE_MB,
} from "@/config/limits";
import type { DashboardSectionId } from "@/config/dashboard";
import type { WorkspaceToolSlug } from "@/config/tools";
import { formatMegabytes } from "@/lib/utils/format-bytes";

export const overviewCopy = {
  usage: {
    title: "Today",
    files: "Files",
    ai: `${AI_NAME} requests`,
    left: (count: number) => `${count} left`,
    resets: "Resets at midnight UTC",
    plan: "Free plan",
    trial: (date: string) => `Pro trial until ${date}`,
  },
  activity: {
    title: "Your activity",
    description: "Files finished on this device in the last 24 hours.",
    files: "Files finished",
    size: "Output size",
    tools: "Tools used",
    top: "Most used",
    none: "None yet",
  },
  recentFiles: {
    title: "Recent files",
    viewAll: "View History",
    empty: "Files you finish in any tool show up here for 24 hours.",
  },
  recentTools: { title: "Jump back in", popular: "Popular tools" },
  tools: { title: "All tools", description: "Everything in your workspace." },
  shortcuts: { title: "Shortcuts", description: "Open a tool with the setting already chosen." },
  guides: { title: "Guides", description: "Focused tools for specific apps and file types. They open on the website." },
  compress: { title: "Compress to size", description: "For forms, exams and upload limits.", caption: "Under" },
  convert: { title: "Convert", description: "Every converted file comes out clean.", caption: "To" },
};

export const greetingCopy = {
  morning: "Good morning",
  afternoon: "Good afternoon",
  evening: "Good evening",
  fallback: "Welcome back",
};

export const moduleTips: Record<WorkspaceToolSlug, { title: string; tips: string[] }> = {
  "heic-to-jpg": {
    title: "Good to know",
    tips: [
      "Photos are converted in your browser and never uploaded",
      "JPG is smaller and opens everywhere; PNG is lossless",
      "EXIF, GPS and camera details are not copied over",
      "Other images (PNG, WebP, AVIF) can be converted too",
    ],
  },
  "svg-to-image": {
    title: "SVG to image",
    tips: [
      "Pick 2x or 4x for sharp images on retina screens",
      "PNG and WebP keep transparency; JPG gets a white background",
      "Web fonts aren't loaded; convert text to outlines first",
      "Everything runs in your browser",
    ],
  },
  "image-to-svg": {
    title: "Tracing to SVG",
    tips: [
      "Best for logos, icons, signatures and flat artwork",
      "Use 2 colors for black and white signatures and stamps",
      "Fewer colors and Simple detail give smaller, cleaner SVGs",
      "Everything runs in your browser",
    ],
  },
  "form-photo": {
    title: "Getting it accepted",
    tips: [
      "Copy the width, height and KB range from your form's notice",
      "Use a front-facing photo with the face in the middle; it's centre-cropped",
      "Scan signatures on white paper with dark ink",
      "Everything runs in your browser",
    ],
  },
  "merge-pdf": {
    title: "Merging PDFs",
    tips: [
      "Use the arrows to set the page order before merging",
      "Old titles, authors and XMP data are not carried over",
      "Password-protected PDFs need the password removed first",
      "Everything runs in your browser",
    ],
  },
  "split-pdf": {
    title: "Splitting PDFs",
    tips: [
      "Every page becomes its own PDF",
      "Several pages download together as a ZIP",
      "Starts as soon as you add a file",
      "Everything runs in your browser",
    ],
  },
  "rotate-pdf": {
    title: "Rotating PDFs",
    tips: [
      "Every page turns by the angle you pick",
      "Document metadata is removed from the saved copy",
      "Text and images aren't re-compressed",
      "Everything runs in your browser",
    ],
  },
  "sign-pdf": {
    title: "Signing PDFs",
    tips: [
      "Draw with a finger on phones, or type your name",
      "Uploaded signatures lose their white background",
      "Pick the last page for most forms",
      "Everything runs in your browser",
    ],
  },
  "compress-pdf": {
    title: "Compressing PDFs",
    tips: [
      "Photos and scans inside the PDF get smaller",
      "Text stays sharp and selectable",
      "Try Strong if a form still says the file is too big",
      "Everything runs in your browser",
    ],
  },
  "jpg-to-pdf": {
    title: "Images to PDF",
    tips: [
      "One image per A4 page, fitted and centred",
      "Use the arrows to set the page order",
      "JPG, PNG, WebP and HEIC all work",
      "Photo EXIF and GPS data are not copied into the PDF",
    ],
  },
  "pdf-to-jpg": {
    title: "PDF pages to JPG",
    tips: [
      "Every page is saved as a sharp JPG",
      "Several pages download together as a ZIP",
      "Starts as soon as you add a file",
      "Everything runs in your browser",
    ],
  },
  "excel-to-pdf": {
    title: "Excel to PDF tips",
    tips: [
      "Every visible sheet becomes its own section",
      "Auto turns wide sheets to landscape",
      "Very wide sheets continue on extra pages",
      "Charts and pictures aren't included",
      "Everything runs in your browser",
    ],
  },
  "pdf-to-excel": {
    title: "PDF to Excel tips",
    tips: [
      "Works best on statements, invoices and reports",
      "Numbers come out as numbers you can add up",
      "Scanned PDFs have no text to read",
      "Check merged or wrapped cells after converting",
      "Everything runs in your browser",
    ],
  },
  "word-to-pdf": {
    title: "Word to PDF tips",
    tips: [
      "Headings, lists, tables and images are kept",
      "Exact fonts, columns and headers may differ",
      "Pick A4 or Letter to match your printer",
      "Old .doc files need saving as .docx first",
      "Everything runs in your browser",
    ],
  },
  "pdf-to-word": {
    title: "PDF to Word tips",
    tips: [
      "You get the text as editable paragraphs",
      "Large text becomes Word headings",
      "Images and exact layout aren't copied",
      "Scanned PDFs have no text to read",
      "Everything runs in your browser",
    ],
  },
  "pdf-to-text": {
    title: "PDF to Text tips",
    tips: [
      "Starts as soon as you add a file",
      "Pages are separated by blank lines",
      "Scanned PDFs have no text to read",
      "Everything runs in your browser",
    ],
  },
  "csv-to-excel": {
    title: "CSV to Excel tips",
    tips: [
      "Commas, semicolons, tabs and pipes are detected",
      "Leading zeros and long IDs stay as text",
      "Hindi and other scripts keep their letters",
      "Everything runs in your browser",
    ],
  },
  "excel-to-csv": {
    title: "Excel to CSV tips",
    tips: [
      "Each visible sheet becomes its own CSV",
      "Several sheets download together as a ZIP",
      "Values are saved as shown in Excel",
      "Files are UTF-8, so Excel opens them correctly",
      "Everything runs in your browser",
    ],
  },
  "change-dpi": {
    title: "DPI tips",
    tips: [
      "Most forms that ask for DPI want 200 or 300",
      "DPI changes the print size, not the pixels or the file quality",
      "To change the pixel size too, use the Image Resizer",
      "JPG and PNG stay lossless; WebP and HEIC are saved as JPG",
      "Everything runs in your browser",
    ],
  },
  "photo-signature": {
    title: "Photo and signature",
    tips: [
      "Add your photo first, then your signature",
      "Use the arrows if they're in the wrong order",
      "Pick the largest size the form allows",
      "Everything runs in your browser",
    ],
  },
  "image-watermark": {
    title: "Watermarking images",
    tips: [
      "The same text goes on every image in the list",
      "White suits dark photos, black suits light ones",
      "Any language and emoji work",
      "Everything runs in your browser",
    ],
  },
  "rotate-image": {
    title: "Rotating tips",
    tips: [
      "90° turns right, 270° turns left",
      "Flip Horizontal mirrors selfies taken with the front camera",
      "The pixels are turned, so forms show the image upright",
      "The format stays the same and metadata is removed",
      "Everything runs in your browser",
    ],
  },
  "shape-image": {
    title: "Shape tips",
    tips: [
      "Circle suits profile photos and avatars",
      "Transparent saves a PNG you can place on any background",
      "Pick White when a site doesn't accept transparent images",
      "Shapes use the centre square, so centre your subject first",
      "Everything runs in your browser",
    ],
  },
  "image-palette": {
    title: "Palette tips",
    tips: [
      "Colours are sorted from the most to the least used",
      "Tap a swatch in the preview to copy its hex code",
      "Logos and flat designs give the cleanest palettes",
      "Make Palette saves a card with every hex code",
      "Everything runs in your browser",
    ],
  },
  "crop-image": {
    title: "Cropping tips",
    tips: [
      "Pick the shape first, then where to keep the picture",
      "1:1 and 4:5 suit profile photos and feed posts",
      "9:16 fits stories and Reels, 16:9 fits video thumbnails",
      "The format stays the same and metadata is removed",
      "Everything runs in your browser",
    ],
  },
  "passport-photo": {
    title: "Printing passport photos",
    tips: [
      "Use a front-facing photo on a plain light background",
      "Print at 100% or actual size, never fit to page",
      "A 4 × 6 in print from a photo shop is the cheapest option",
      "Check your country's rules before you print",
      "Everything runs in your browser",
    ],
  },
  "organize-pdf": {
    title: "Organizing pages",
    tips: [
      "Tap the cross on a page to remove it",
      "Use the arrows to move a page earlier or later",
      "Type ranges like 1-3, 5 to extract pages from long PDFs",
      "The same order applies to every PDF in the list",
      "Everything runs in your browser",
    ],
  },
  "pdf-page-numbers": {
    title: "Page numbers",
    tips: [
      "Bottom centre is the most common position",
      "Skip the cover so numbering looks right on reports",
      "Rotated pages get upright numbers",
      "Document metadata is removed from the saved copy",
      "Everything runs in your browser",
    ],
  },
  "pdf-watermark": {
    title: "Watermarking PDFs",
    tips: [
      "Diagonal is the classic look for CONFIDENTIAL or DRAFT",
      "Tiled is harder to crop out of screenshots",
      "Light keeps the text underneath easy to read",
      "Keep your original: the watermark is part of the saved copy",
      "Everything runs in your browser",
    ],
  },
  "remove-metadata": {
    title: "What gets removed",
    tips: [
      "C2PA Content Credentials and AI generator tags",
      "EXIF, XMP, IPTC and GPS location in photos and videos",
      "Authors, company and comment names in PDF and Office files",
      "Audio and video are never re-encoded",
      "Every file is re-checked after cleaning",
    ],
  },
  "convert-format": {
    title: "Choosing a format",
    tips: [
      "WebP is a good default for the web",
      "AVIF gives the smallest files for photos",
      "Images convert at maximum quality; use the compressor to shrink them",
      "Metadata is removed from every converted file",
    ],
  },
  "compress-image": {
    title: "Picking a level",
    tips: [
      "Balanced is a good default for websites",
      "Light keeps every detail for print or editing",
      "Strong is best for thumbnails and email",
      "Target Size gets each file under a limit, like 100 KB for forms",
      "The file format stays the same",
      "Metadata is removed from every compressed file",
    ],
  },
  "resize-image": {
    title: "Resizing tips",
    tips: [
      "Percentage keeps the shape of every image",
      "Fill in only width or height to scale the other side",
      "Untick aspect ratio to stretch to an exact size",
      `Images go up to ${MAX_RESIZE_DIMENSION} px on each side`,
      "Metadata is removed from every resized file",
    ],
  },
  "image-alt-text": {
    title: "How it works",
    tips: [
      "AI looks at each image and writes alt text",
      "Copy alt text, description or keywords in one click",
      "Downloads are renamed with an SEO file name",
      "Each image uses one AI request from your daily limit",
      "Real people are never named",
    ],
  },
  "edit-metadata": {
    title: "How it works",
    tips: [
      "Fill in only the fields you need",
      "The same details go into every image in the batch",
      "Separate keywords with commas",
      "Existing tags, GPS and AI credits are removed",
      "Use View Metadata to check the result",
    ],
  },
  "view-metadata": {
    title: "Reading the report",
    tips: [
      "AI-related tags are flagged and listed first",
      "Groups show where each tag lives: XMP, EXIF, GPS, authors",
      "PDF, Office, audio and video are read on your device",
      "Inspecting doesn't count towards your daily limit",
      "Use Remove Metadata to strip what you find",
    ],
  },
};

export const shellCopy = {
  home: "Pexlora home",
  collapse: "Collapse sidebar",
  expand: "Expand sidebar",
  searchTools: "Search tools",
  searchShortcut: "Search tools (Ctrl+K or ⌘K)",
  searchKeys: (apple: boolean) => (apple ? "⌘ K" : "Ctrl K"),
  searchPlaceholder: "Search tools and pages",
  noResultsFor: "No tools found for",
  noResultsHint: "Try a file type like PDF, HEIC or WebP, or an action like compress, crop or merge.",
  popularTools: "Popular tools",
  closeSearch: "Close search",
  escKey: "Esc",
  hintNavigate: "Navigate",
  hintOpen: "Open",
  hintClose: "Close",
  resultCount: (count: number) => `${count} ${count === 1 ? "result" : "results"}`,
  website: "Open website",
  settings: "Account settings",
  filesLeft: (left: number) => `${left} ${left === 1 ? "file" : "files"} left`,
  ofToday: (limit: number) => `of ${limit} today`,
  tips: "Tips",
  limits: "Limits",
  sectionsLabel: "Sections",
  sectionShort: {
    general: "Home",
    metadata: "Metadata",
    image: "Image",
    pdf: "PDF",
    convert: "Convert",
    ai: "AI",
    utility: "Utilities",
  } satisfies Record<DashboardSectionId, string>,
  toolCount: (count: number) => `${count} ${count === 1 ? "tool" : "tools"}`,
  generalNote: "Your usage, files and account",
  filterTools: "Filter tools",
  noMatches: "No tools match",
};

export const sharedLimits = [
  { label: "Images", value: formatMegabytes(FILE_SIZE_LIMITS_MB.image) },
  { label: "Convert, Edit Metadata, AVIF, TIFF, GIF", value: formatMegabytes(SERVER_IMAGE_SIZE_MB) },
  { label: "PDF and Office", value: formatMegabytes(FILE_SIZE_LIMITS_MB.pdf) },
  { label: "Audio", value: formatMegabytes(FILE_SIZE_LIMITS_MB.audio) },
  { label: "Video", value: formatMegabytes(FILE_SIZE_LIMITS_MB.video) },
  { label: "Files per batch", value: String(MAX_FILES_PER_BATCH) },
  { label: "Daily limit", value: `${DAILY_LIMITS.user} files` },
];

export const historyCopy = {
  empty: "Nothing here yet. Files you process stay on this device for 24 hours.",
  emptyTitle: "No files yet",
  openTools: "Open a Tool",
  clear: "Clear History",
  cleared: "History cleared",
  removed: (name: string) => `Removed ${name}`,
  remove: "Remove From History",
  useIn: "Open in another tool",
  moreActions: (name: string) => `More actions for ${name}`,
  savedAt: (time: string) => `Saved ${time}`,
  expires: (time: string) => `Removed ${time}`,
  searchLabel: "Search files",
  searchPlaceholder: "Search by file name",
  sortLabel: "Sort files",
  sorts: { newest: "Newest", oldest: "Oldest", largest: "Largest" },
  categoryLabel: "Filter by tool type",
  categories: { all: "All", metadata: "Metadata", image: "Images", pdf: "PDFs", convert: "Converted", ai: "AI", utility: "Utilities" },
  toolFilter: (tool: string) => `Tool: ${tool}`,
  removeToolFilter: "Remove tool filter",
  showing: (shown: number, total: number) => (shown === total ? `${total} files` : `${shown} of ${total} files`),
  noMatch: "No files match these filters.",
  resetFilters: "Clear Filters",
  summaryTitle: "On this device",
  stats: { files: "Files", size: "Size", tools: "Tools" },
  byTool: "By tool",
  zipName: "pexlora-files.zip",
  privacy: "Files stay in this browser only. Each one is removed 24 hours after you made it.",
};

export const tabBarCopy = {
  label: "Dashboard",
  home: "Home",
  tools: "Tools",
  history: "History",
  more: "More",
};
