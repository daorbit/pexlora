import { AI_NAME } from "@/config/brand";
import { AI_DAILY_LIMITS, DAILY_LIMITS, FILE_SIZE_LIMITS_MB, MAX_FILES_PER_BATCH, PARALLEL_FILE_JOBS } from "@/config/limits";
import { formatPerDay, type Currency } from "@/config/currency";
import {
  PRO_FILES_PER_BATCH,
  PRO_LIMITS,
  PRO_LOCAL_FILE_SIZE_LIMITS_MB,
  PRO_PARALLEL_FILE_JOBS,
  PRO_TRIAL_DAYS,
  REFUND_WINDOW_DAYS,
  type PlanId,
  type PlanPrices,
} from "@/config/plans";
import { formatMegabytes } from "@/lib/utils/format-bytes";

const number = (value: number) => value.toLocaleString("en-IN");

const freeSize = (kind: keyof typeof FILE_SIZE_LIMITS_MB) => formatMegabytes(FILE_SIZE_LIMITS_MB[kind]);
const proSize = (kind: keyof typeof PRO_LOCAL_FILE_SIZE_LIMITS_MB) => formatMegabytes(PRO_LOCAL_FILE_SIZE_LIMITS_MB[kind]);

const MONTHS_PER_YEAR = 12;

export const planCopy: Record<PlanId, { name: string; duration: string; note: string; shortNote: string; cta: string }> = {
  "pro-7": { name: "7-Day Pass", duration: "7 days", note: "For one urgent job, like an exam form or a big batch.", shortNote: "One urgent job, like an exam form", cta: "Get 7 Days" },
  "pro-30": { name: "30-Day Pass", duration: "30 days", note: "For a busy month of cleaning, resizing and converting.", shortNote: "A busy month of files", cta: "Get 30 Days" },
  "pro-365": { name: "1-Year Pass", duration: "365 days", note: "For regular use all year. The lowest price per day.", shortNote: "The lowest price per day", cta: "Get 1 Year" },
  "pro-lifetime": { name: "Lifetime", duration: "No expiry", note: "Pay once and keep Pro for good.", shortNote: "Pay once, keep Pro for good", cta: "Get Lifetime" },
};

export function yearSaving(prices: PlanPrices, currency: Currency) {
  return Math.max(0, Math.round((1 - prices["pro-365"][currency] / (prices["pro-30"][currency] * MONTHS_PER_YEAR)) * 100));
}

export const planCardCopy = {
  bestValue: (percent: number) => (percent > 0 ? `Best Value · Save ${percent}% vs monthly` : "Best Value"),
  paidOnce: "paid once",
  discount: (percent: number) => `−${percent}%`,
};

export const currencyCopy = {
  label: "Show prices in",
  options: [
    { value: "INR" as Currency, label: "₹ INR" },
    { value: "USD" as Currency, label: "$ USD" },
  ],
  notes: {
    INR: "Checkout charges in rupees. UPI, cards, net banking and wallets.",
    USD: "Checkout charges in US dollars by card. UPI is only available in rupees.",
  } satisfies Record<Currency, string>,
};

export const unlocksCopy = {
  eyebrow: "Every pass unlocks",
  title: "The same Pro, for as long as you need it",
  note: "Passes differ only in how long they last.",
  items: [
    { id: "files", value: number(PRO_LIMITS.files), label: "files a day", free: `Free: ${number(DAILY_LIMITS.user)}` },
    { id: "batch", value: String(PRO_FILES_PER_BATCH), label: "files per batch", free: `Free: ${MAX_FILES_PER_BATCH}` },
    { id: "size", value: proSize("image"), label: `photos, ${proSize("pdf")} PDFs`, free: `Free: ${freeSize("image")}, ${freeSize("pdf")}` },
    { id: "parallel", value: String(PRO_PARALLEL_FILE_JOBS), label: "files at once", free: `Free: ${PARALLEL_FILE_JOBS}` },
    { id: "ai", value: String(PRO_LIMITS.ai), label: `${AI_NAME} requests a day`, free: `Free: ${AI_DAILY_LIMITS.user}` },
  ],
};

export const pricingCopy = {
  metaTitle: "Pricing: Pro Passes, Paid Once",
  description: `Pexlora is free to use. Pro raises your limits to ${number(PRO_LIMITS.files)} files and ${PRO_LIMITS.ai} ${AI_NAME} requests a day with a one-time payment. No subscription, no auto-renewal.`,
  eyebrow: "Pricing",
  title: "Pay once.",
  highlight: "No subscription.",
  lead: "Every tool stays free. Pro raises your daily limits for as long as your pass lasts, and it never renews on its own.",
  featured: "Best Value",
  perksTitle: "Everything in Free, plus",
  perks: [
    `${number(PRO_LIMITS.files)} files a day`,
    `${PRO_FILES_PER_BATCH} files per batch`,
    `Photos up to ${proSize("image")}, PDFs up to ${proSize("pdf")}`,
    "Faster batch processing",
    `${PRO_LIMITS.ai} ${AI_NAME} requests a day`,
  ],
  perDay: (days: number | null, amount: number, currency: Currency) => (days === null ? "Never expires" : `${formatPerDay(amount, days, currency)} a day`),
  guaranteesLabel: "What every pass includes",
  guarantees: [
    { id: "once", title: "Pay once", body: "No mandate, no auto-renewal. It just ends." },
    { id: "instant", title: "Instant access", body: "Pro switches on the moment you pay." },
    { id: "refund", title: `${REFUND_WINDOW_DAYS}-day refund`, body: "Not right for you? Get the full amount back." },
    { id: "secure", title: "Razorpay checkout", body: "UPI and cards in rupees, or cards in US dollars." },
  ],
  extend: "Buying again while Pro is active adds the days to your current pass.",
  testMode: (amount: string) => `Test mode: Checkout charges ${amount}`,
  activeUntil: (date: string) => `Pro is active until ${date}.`,
  activeLifetime: "You have Pro for life.",
  compareEyebrow: "Compare",
  compareTitle: "Free and Pro, side by side",
  compareCorner: "Limits",
  compareDescription: "Every tool works on every plan. Pro raises the limits and makes big batches faster.",
  compareColumns: [
    { label: "Guest", short: "Guest" },
    { label: "Free account", short: "Free" },
    { label: "Pro", short: "Pro" },
  ],
  compareGroups: [
    {
      title: "Daily limits",
      rows: [
        { label: "Files per day", values: [number(DAILY_LIMITS.anonymous), number(DAILY_LIMITS.user), number(PRO_LIMITS.files)] },
        { label: "Files per batch", values: [`${MAX_FILES_PER_BATCH}`, `${MAX_FILES_PER_BATCH}`, `${PRO_FILES_PER_BATCH}`] },
        { label: "Faster batch processing", values: [false, false, true] },
      ],
    },
    {
      title: "File size, in-browser tools",
      rows: [
        { label: "Photos", values: [freeSize("image"), freeSize("image"), proSize("image")] },
        { label: "PDF and Office", values: [freeSize("pdf"), freeSize("pdf"), proSize("pdf")] },
        { label: "Audio", values: [freeSize("audio"), freeSize("audio"), proSize("audio")] },
      ],
    },
    {
      title: AI_NAME,
      rows: [
        { label: "Requests per day", values: [`${AI_DAILY_LIMITS.anonymous}`, `${AI_DAILY_LIMITS.user}`, `${PRO_LIMITS.ai}`] },
      ],
    },
    {
      title: "Always included",
      rows: [
        { label: "Every tool", values: [true, true, true] },
        { label: "No ads", values: [true, true, true] },
        { label: "Results kept on this device for 24 hours", values: [true, true, true] },
      ],
    },
  ] satisfies { title: string; rows: { label: string; values: (string | boolean)[] }[] }[],
  freeTitle: "Not ready to pay?",
  freeBody: `Every tool stays free. Create an account for ${number(DAILY_LIMITS.user)} files a day, no card needed. New accounts get ${PRO_TRIAL_DAYS} days of Pro free.`,
  freeCta: "Browse Free Tools",
  freeSignUp: "Create Free Account",
  faqDescription: "Payments, refunds and what happens when a pass ends.",
  faqs: [
    {
      question: "Is this a subscription?",
      answer: "No. You pay once and the pass simply ends when its time is up. We never charge your card or UPI again.",
    },
    {
      question: "What happens when my pass ends?",
      answer: `Your account goes back to the free limits of ${DAILY_LIMITS.user} files a day. Nothing is deleted.`,
    },
    {
      question: "Can I get a refund?",
      answer: `Yes. If Pro isn't right for you, ask within ${REFUND_WINDOW_DAYS} days of paying and we refund the full amount.`,
    },
    {
      question: "How do I pay?",
      answer: "Through Razorpay. In rupees you can use UPI, cards, net banking or wallets; outside India you can pay by card in US dollars. Your payment details go to Razorpay, never to us.",
    },
    {
      question: "When does Pro start?",
      answer: "Right after the payment goes through. Your new limits apply straight away.",
    },
  ],
};

export const checkoutCopy = {
  description: (plan: string) => `Pexlora Pro, ${plan}`,
  failed: "Payment didn't go through. You haven't been charged.",
  pending: "Payment received. Pro will switch on in a moment.",
  unavailable: "Payments aren't available right now. Please try again later.",
  loadFailed: "Couldn't open the payment window. Check your connection and try again.",
  processing: "Opening Checkout",
};

export const proWelcomeCopy = {
  eyebrow: "Payment received",
  highlight: "You're Pro",
  title: "now.",
  until: (plan: string, date: string) => `Your ${plan} is active until ${date}.`,
  lifetime: "Pro is yours for life. It never expires.",
  perksTitle: "Unlocked just now",
  start: "Start Using Pro",
  billing: "View Billing",
  close: "Close",
};

export const memberCopy = {
  badge: "Pro",
  member: "Pro member",
  until: (date: string) => `Until ${date}`,
  lifetime: "Lifetime",
  label: (planName: string) => `Pro member, ${planName}`,
};

export const upsellCopy = {
  account: "Create Free Account",
  pro: "Get Pro",
};

export const limitUpsellCopy = {
  biggerWithPro: `Pro takes photos up to ${proSize("image")} and PDFs up to ${proSize("pdf")}.`,
  batch: (limit: number, skipped: number, pro: boolean) =>
    `You can add up to ${limit} files at a time, so ${skipped} ${skipped === 1 ? "file was" : "files were"} left out.${
      pro ? "" : ` Pro runs ${PRO_FILES_PER_BATCH} at once.`
    }`,
};

export const billingCopy = {
  title: "Plan & billing",
  currentPlan: "Current plan",
  free: "Free",
  pro: "Pro",
  until: (date: string) => `Until ${date}`,
  lifetime: "Lifetime",
  upgrade: "Get Pro",
  extend: "Extend",
  dailyLimit: "Daily limit",
  resets: "Resets every day at midnight UTC.",
  files: (count: number) => `${number(count)} files`,
  history: "Billing history",
  historyEmpty: "No payments yet.",
  refunded: "Refunded",
  paid: "Paid",
};
