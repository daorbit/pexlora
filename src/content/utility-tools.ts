import { AI_NAME } from "@/config/brand";
import type { UtilityToolSlug } from "@/config/utility-tools";
import { ZIP_MAX_TOTAL_MB } from "@/config/limits";
import type { MaskStyle, PiiKind } from "@/lib/utility/pii-redact";

type Faq = { question: string; answer: string };

export const utilityTitles: Record<UtilityToolSlug, string> = {
  "link-cleaner": "Link Cleaner: Remove Tracking from URLs Free",
  "remove-personal-info": "Remove Personal Info from Text Free",
  "zip-files": "ZIP Files Online Free: Make a ZIP",
  "unzip-files": "Unzip Files Online Free: Open a ZIP",
  "svg-preview": "SVG Viewer: Preview, Edit & Convert SVG Free",
  "form-kit": "Exam Form Kit: Photo & Signature Size from Notice",
  "exam-photo-checker": "Exam Photo Checker: Is Your Photo Form-Ready?",
};

export const utilityShortLabels: Record<UtilityToolSlug, string> = {
  "link-cleaner": "Links",
  "remove-personal-info": "Redact",
  "zip-files": "ZIP",
  "unzip-files": "Unzip",
  "svg-preview": "SVG",
  "form-kit": "Form Kit",
  "exam-photo-checker": "Check",
};

export const linkCleanerCopy = {
  input: "Links or message",
  output: "Clean links",
  sample:
    "Look at this: https://www.youtube.com/watch?v=dQw4w9WgXcQ&si=Kp3aB7xYz_12&feature=shared and this deal https://www.amazon.in/dp/B0CHX1W1XY/ref=sr_1_3?tag=deals-21&psc=1&qid=1716892",
  empty: "Paste a link or a whole message. Tracking is removed as you type.",
  noLinks: "No links found in this text.",
  summary: (removed: number, links: number) =>
    removed ? `Removed ${removed} tracker${removed === 1 ? "" : "s"} from ${links} link${links === 1 ? "" : "s"}` : `${links} link${links === 1 ? " is" : "s are"} already clean`,
  removedLabel: "Removed",
  unwrapped: "redirect",
  shareTitle: "Clean link",
};

export const piiCopy = {
  input: "Text",
  output: "Safe to share",
  sample:
    "Hi, it's Aarav. Mail me at aarav.sharma@gmail.com or call +91 98765 43210. Pay to aarav@okaxis. My PAN is ABCPE1234F and the card ending is 4111 1111 1111 1111. Server IP 192.168.1.20.",
  empty: "Paste text with emails, phone numbers or IDs. They're hidden as you type.",
  nothingFound: "Nothing to hide was found.",
  found: (count: number) => `Hid ${count} item${count === 1 ? "" : "s"}`,
  hide: "Hide",
  style: "Style",
  styleLabel: "Masking style",
  styles: {
    partial: { label: "Partial", hint: "98•••••210" },
    label: { label: "Labels", hint: "[PHONE]" },
  } satisfies Record<MaskStyle, { label: string; hint: string }>,
  kinds: {
    email: "Emails",
    phone: "Phone numbers",
    card: "Card numbers",
    aadhaar: "Aadhaar",
    pan: "PAN",
    upi: "UPI IDs",
    ip: "IP addresses",
  } satisfies Record<PiiKind, string>,
  labels: {
    email: "EMAIL",
    phone: "PHONE",
    card: "CARD",
    aadhaar: "AADHAAR",
    pan: "PAN",
    upi: "UPI",
    ip: "IP",
  } satisfies Record<PiiKind, string>,
  note: "Detection uses patterns, so check the result before you share. Names and street addresses aren't detected.",
  shareTitle: "Redacted text",
};

const fileCount = (count: number) => `${count.toLocaleString("en-IN")} ${count === 1 ? "file" : "files"}`;

export const zipCopy = {
  modeLabel: "ZIP tools",
  modes: { create: "Create ZIP", extract: "Unzip" },
  files: (count: number, size: string) => `${fileCount(count)} · ${size}`,
};

export const zipCreateCopy = {
  drop: {
    title: "Drop files or click to browse",
    mobileTitle: "Tap to add files",
    formats: `Any file type · up to ${ZIP_MAX_TOTAL_MB} MB in total`,
    note: "Files are zipped in your browser and never uploaded.",
    samples: false,
    batch: false,
  },
  step: "Name your ZIP",
  stepDone: "ZIP created",
  help: {
    title: "How it works",
    items: ["Add any files, up to the size limit", "Give the ZIP a name", "Save it, nothing is uploaded"],
  },
  resultLabel: "Your ZIP",
  count: fileCount,
  before: (size: string) => `${size} of files`,
  after: (size: string) => `${size} ZIP, ready to save`,
  nameLabel: "ZIP name",
  namePlaceholder: "files",
  extension: ".zip",
  action: "Create ZIP",
  working: "Zipping your files",
  save: "Save ZIP",
  failed: "The ZIP couldn't be created. Remove very large files and try again.",
  tooLarge: `Files are over ${ZIP_MAX_TOTAL_MB} MB in total. Remove some and try again.`,
  remove: (name: string) => `Remove ${name}`,
  cleared: (count: number) => `Cleared ${fileCount(count)}`,
};

export const zipExtractCopy = {
  drop: {
    title: "Drop a ZIP file or click to browse",
    mobileTitle: "Tap to add a ZIP",
    formats: `ZIP · up to ${ZIP_MAX_TOTAL_MB} MB`,
    note: "The ZIP is opened in your browser and never uploaded.",
    samples: false,
    batch: false,
  },
  step: "Unzip",
  stepDone: "Unzipped",
  working: "Opening your ZIP",
  another: "Open Another",
  listLabel: "Files in this ZIP",
  search: "Search files",
  matches: (count: number, total: number) => `${count.toLocaleString("en-IN")} of ${fileCount(total)}`,
  emptyTitle: "Your files show up here",
  emptyBody: "Add a ZIP to search, preview and save the files inside.",
  noMatches: "No files match your search.",
  more: (count: number) => `Show ${count.toLocaleString("en-IN")} More`,
  saveAll: (count: number) => `Save All (${count.toLocaleString("en-IN")})`,
  saveMatches: (count: number) => `Save Found (${count.toLocaleString("en-IN")})`,
  save: (name: string) => `Save ${name}`,
  folderHint: "You pick a folder once. Folders inside the ZIP are kept.",
  savedTo: (count: number, folder: string) => `${fileCount(count)} saved in "${folder}"`,
  savedSome: (saved: number, failed: number) => `${fileCount(saved)} saved, ${fileCount(failed)} couldn't be saved`,
  folderFailed: "The files couldn't be saved in that folder. Pick another one and try again.",
  preview: (name: string) => `Preview ${name}`,
  previewEmpty: "Pick a file from the list to preview it here.",
  closePreview: "Close preview",
  notZip: "That isn't a ZIP file. Pick a file ending in .zip.",
  unreadable: "This ZIP couldn't be opened. It may be damaged or password protected.",
  empty: "This ZIP is empty.",
  tooLarge: `ZIPs can be up to ${ZIP_MAX_TOTAL_MB} MB.`,
};

const inBrowser: Faq = {
  question: "Is my data uploaded?",
  answer: "No. Everything runs in your browser, so the text and files you add never leave your device.",
};

export const utilityFaqs: Record<UtilityToolSlug, Faq[]> = {
  "link-cleaner": [
    {
      question: "What does the link cleaner remove?",
      answer:
        "Tracking parameters such as utm_source, fbclid, gclid and msclkid, YouTube and Spotify share codes (si), X and LinkedIn tracking, and Amazon and Flipkart referral tags. Google, Facebook, Instagram and YouTube redirect links are unwrapped to the real address.",
    },
    {
      question: "Will the cleaned link still work?",
      answer:
        "Yes. Only tracking is removed; parts that choose the page, video, product or variant stay. If a site ever breaks, compare it with the original, which you can still copy from your input.",
    },
    {
      question: "Why remove tracking from links?",
      answer:
        "Share codes can tie a link back to your account, and campaign tags tell sites where the click came from. Clean links are shorter and don't pass that along to the person you send them to.",
    },
    inBrowser,
  ],
  "remove-personal-info": [
    {
      question: "What personal info is detected?",
      answer: "Emails, phone numbers, card numbers (checked with the Luhn rule), Aadhaar numbers (checked with their checksum), PAN, UPI IDs and IPv4 addresses.",
    },
    {
      question: "Does it find names and addresses?",
      answer: "No. Names and street addresses have no fixed pattern, so read the result and remove them yourself before sharing.",
    },
    {
      question: "Partial or labels?",
      answer:
        "Partial keeps a few characters (a•••@g•••.com, ••••••3210) so the reader can still tell items apart. Labels replace each item with a tag like [PHONE], which is better for logs and support tickets.",
    },
    inBrowser,
  ],
  "zip-files": [
    {
      question: "Can I zip any type of file?",
      answer: `Yes. Photos, documents, videos or anything else, up to ${ZIP_MAX_TOTAL_MB} MB in total. Files with the same name are renamed so nothing is overwritten.`,
    },
    {
      question: "Does zipping make files smaller?",
      answer: "The files are packed together without extra compression, so the ZIP is about as big as the files inside it.",
    },
    {
      question: "Can I add a password to the ZIP?",
      answer: "Not yet. ZIPs made here aren't encrypted, so anyone who has the file can open it.",
    },
    inBrowser,
  ],
  "unzip-files": [
    {
      question: "Can I open password-protected ZIP files?",
      answer: "Not yet. Encrypted ZIPs can't be opened here; use your computer's built-in tool or an app like 7-Zip.",
    },
    {
      question: "How does Save All work?",
      answer:
        "In Chrome and Edge on a computer you pick a folder once, and every file is written into a new folder named after the ZIP, with its folders kept. Other browsers download the files one by one.",
    },
    {
      question: "How do I unzip on an iPhone?",
      answer: "Add the ZIP and tap Save All. Photos and videos go through the share sheet so you can save them to Photos.",
    },
    {
      question: "Can I look at a file before saving it?",
      answer:
        "Yes. Pick a file from the list to preview images, PDFs, videos, audio, spreadsheets and text files such as JSON. Search finds files by name or folder.",
    },
    inBrowser,
  ],
  "svg-preview": [
    {
      question: "How do I view an SVG file online?",
      answer:
        "Open the SVG with Open SVG, drop it on the editor or paste its code. The preview updates as you type, and you can zoom, fit it to the view and switch the background to check transparent areas.",
    },
    {
      question: "Is it safe to open an SVG someone sent me?",
      answer:
        "The preview draws the SVG as an image, the same way a browser shows it in an img tag. Scripts inside the file don't run, and it can't load anything from the internet.",
    },
    {
      question: "What does Optimize change?",
      answer:
        "It removes comments, editor data from apps like Inkscape, Illustrator and Sketch, unused namespaces and empty groups, and rounds numbers to three decimal places. Titles and text are kept. Check the preview afterwards, and press Undo on the message if anything looks different.",
    },
    {
      question: "How do I change the colours of an SVG?",
      answer:
        "Open Colours to see every fill, stroke and gradient colour in the file. Pick a new one and every place that colour is used changes at once, in the code and the preview.",
    },
    {
      question: "Can I use the SVG in React or React Native?",
      answer:
        "Yes. The React tab turns it into a typed component with props passed through to the svg. The React Native tab uses react-native-svg and leaves out titles, styles and elements that library doesn't support.",
    },
    {
      question: "How do I convert SVG to JSX or TSX?",
      answer:
        "Open the React tab. Attributes such as stroke-width and class become strokeWidth and className, inline styles become objects, and the result is a typed component you can copy into a .tsx file.",
    },
    {
      question: "How do I convert SVG to a data URI or base64?",
      answer:
        "Open the Data URI tab and pick URL-encoded or Base64. URL-encoded is usually smaller for CSS; Base64 works everywhere. A ready CSS background-image line is shown too.",
    },
    {
      question: "How do I convert an SVG to PNG?",
      answer:
        "Open the PNG tab, pick PNG, JPG or WebP and a size such as 2× or 1024 px, then save. For many files at once, use SVG to PNG.",
    },
    inBrowser,
  ],
  "form-kit": [
    {
      question: "How does the Form Kit work?",
      answer: `Paste the part of the notice that lists the photo and signature rules. ${AI_NAME} reads the pixel sizes and KB limits for each upload, you check the numbers, then add a file to each card. Every file is cropped to the exact size and saved as the best-quality JPG inside the KB range.`,
    },
    {
      question: "Which uploads can it prepare?",
      answer:
        "Photo, signature, left thumb impression and handwritten declaration, up to six uploads from one notice. If the notice includes the declaration text, you can copy it and write it out by hand.",
    },
    {
      question: "Are my photos uploaded?",
      answer: `No. Only the notice text you paste goes to ${AI_NAME}. Your photos are resized in your browser and never leave your device. The saved JPGs have no EXIF or GPS data inside.`,
    },
    {
      question: "Can I trust the sizes it reads?",
      answer:
        "Check them. AI can misread a notice, and rules change between years, so every number stays editable. Compare the table with the official notice before you submit, and change anything that differs.",
    },
    {
      question: "What do the checks mean?",
      answer:
        "Each file is checked for the exact size, a file size inside the KB range, a light background for photos, and dark ink on light paper for signatures, thumbs and declarations. The checks are a quick guide, not a guarantee that a form will accept the file.",
    },
    {
      question: "What if my exam is already listed?",
      answer:
        "Pick it under Or start from an exam to load the common sizes for that exam without using AI. Check the latest notice anyway, since sizes change.",
    },
  ],
  "exam-photo-checker": [
    {
      question: "What does the photo checker look at?",
      answer:
        "The pixel size, the file size in KB, whether it's a JPG, and the tones: a light background for photos, and dark ink on light paper for signatures, thumb impressions and declarations.",
    },
    {
      question: "Why was my photo rejected by the form?",
      answer:
        "Most rejections come from a file over the KB limit, the wrong pixel size, a PNG or HEIC file where JPG is asked for, or a dark or busy background. Add your photo here, set the numbers from the notice, and every problem is listed.",
    },
    {
      question: "What does Fix It do?",
      answer:
        "It crops a copy to the exact size from the centre and saves the best-quality JPG inside the KB range, then checks the copy again. Your original isn't changed. It can't fix a dark background or faint ink; retake the photo for those.",
    },
    {
      question: "Does a green result mean the form will accept it?",
      answer:
        "No. The checks cover size, type and tone only. Rules change between years, so compare the numbers with the latest notice, and some exams now ask for a live photo taken on their own site.",
    },
    {
      question: "Is my photo uploaded?",
      answer: "No. The photo is checked and fixed in your browser and never leaves your device. Checking is free; each fixed copy counts as one file in your daily limit.",
    },
  ],
};

export const utilityRelatedGuides: Record<UtilityToolSlug, string[]> = {
  "link-cleaner": ["remove-exif-data", "remove-gps-from-photo", "remove-location-from-iphone-photos", "exif-viewer"],
  "remove-personal-info": ["remove-exif-data", "remove-gps-from-photo", "remove-location-from-iphone-photos", "exif-viewer"],
  "zip-files": ["remove-exif-data", "remove-gps-from-photo", "exif-viewer", "remove-location-from-iphone-photos"],
  "unzip-files": ["exif-viewer", "remove-exif-data", "remove-gps-from-photo", "remove-location-from-iphone-photos"],
  "svg-preview": ["exif-viewer", "remove-exif-data", "remove-c2pa-content-credentials", "ai-metadata-checker"],
  "form-kit": ["remove-exif-data", "remove-gps-from-photo", "exif-viewer", "remove-location-from-iphone-photos"],
  "exam-photo-checker": ["exif-viewer", "remove-exif-data", "remove-gps-from-photo", "remove-location-from-iphone-photos"],
};
