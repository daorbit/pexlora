import type { FileKind } from "@/config/file-formats";

export const DAILY_LIMITS = {
  anonymous: 10,
  user: 100,
} as const;

export const AI_DAILY_LIMITS = {
  anonymous: 5,
  user: 30,
} as const;

export const AI_DAILY_NEURON_BUDGET = 9_500;

export const AI_PRO_RESERVED_NEURONS = 1_000;

export const AI_TEXT_LIMITS = { minWords: 40, maxCharacters: 6000 } as const;

export const MAX_FILES_PER_BATCH = 10;

export const PARALLEL_FILE_JOBS = 3;

export const MAX_RESIZE_DIMENSION = 8000;

export const RESIZE_PERCENT_RANGE = { min: 10, max: 200, step: 5 } as const;

export const COMPRESS_TARGET_KB_RANGE = { min: 5, max: 4096 } as const;

export const FORM_PHOTO_KB_RANGE = { min: 2, max: 2048 } as const;

export const FORM_KIT_NOTICE_LIMITS = { minCharacters: 40, maxCharacters: 6000 } as const;

export const FORM_KIT_MAX_UPLOADS = 6;

export const FORM_KIT_DECLARATION_MAX_CHARACTERS = 1200;

export const DPI_RANGE = { min: 10, max: 2400 } as const;

export const ZIP_MAX_TOTAL_MB = 500;

export const ZIP_LIST_PAGE = 100;

export const ZIP_PARALLEL_READS = 8;

export const FOLDER_PARALLEL_WRITES = 6;

export const UTILITY_TEXT_MAX_CHARACTERS = 50000;

export const SVG_PREVIEW_MAX_MB = 5;

export const SVG_NUMBER_PRECISION = 3;

export const SVG_ZOOM = { min: 10, max: 800, step: 25, default: 100 } as const;

export const MAX_METADATA_TEXT_LENGTH = 300;

export const MAX_WATERMARK_LENGTH = 50;

export const PDF_THUMBNAIL_SIDE = 180;
export const PDF_PREVIEW_SIDE = 1000;

export const PDF_PAGE_LIMIT = 200;

export const PDF_RENDER_MAX_SIDE = 2400;

export const PDF_COMPRESS_SETTINGS = {
  light: { maxSide: 2200, quality: 0.8 },
  balanced: { maxSide: 1600, quality: 0.65 },
  strong: { maxSide: 1100, quality: 0.5 },
} as const;

export const PDF_COMPRESS_MIN_SAVING = 0.9;

export const PDF_COMPRESS_TARGET_STEPS = [
  { maxSide: 2200, quality: 0.8 },
  { maxSide: 1800, quality: 0.7 },
  { maxSide: 1600, quality: 0.62 },
  { maxSide: 1300, quality: 0.55 },
  { maxSide: 1100, quality: 0.48 },
  { maxSide: 900, quality: 0.4 },
  { maxSide: 750, quality: 0.34 },
] as const;

export const SIGN_PDF = {
  widths: { small: 110, medium: 160, large: 220 },
  margin: 36,
  maxHeightShare: 0.2,
} as const;

export const SIGNATURE_IMAGE = {
  padWidth: 600,
  padHeight: 200,
  stroke: 3,
  typedSize: 96,
  whiteCutoff: 200,
  trimPadding: 6,
  inks: { black: "#10120d", blue: "#1f3a93" },
} as const;

export const PHOTO_SIGN_LAYOUT = {
  maxSide: 600,
  gap: 8,
  padding: 8,
  signatureShare: 0.45,
  shrinkStep: 0.85,
  minSide: 160,
} as const;

export const PDF_PRINT_MAX_SIDE = 3600;

export const PDF_IMAGE_DPI = { screen: 150, print: 300 } as const;

export const SHEET_CELL_LIMIT = 300_000;

export const PREVIEW_TEXT_LINES = 200;

export const PREVIEW_TEXT_MAX_BYTES = 2 * 1024 * 1024;

export const PREVIEW_SHEET_ROWS = 50;

export const PREVIEW_SHEET_MAX_BYTES = 5 * 1024 * 1024;

export const FILE_SIZE_LIMITS_MB: Record<FileKind, number> = {
  image: 10,
  vector: 5,
  pdf: 100,
  office: 100,
  sheet: 50,
  audio: 300,
  video: 2048,
};

export const SERVER_IMAGE_SIZE_MB = 4;

export const SESSION_RETENTION_HOURS = 24;

export const CHANGELOG_NEW_DAYS = 14;

export const MAX_IMAGE_SIZE_MB = SERVER_IMAGE_SIZE_MB;
export const MAX_IMAGE_SIZE = MAX_IMAGE_SIZE_MB * 1024 * 1024;

export const BROWSER_MAX_PIXELS = 40_000_000;

export const BROWSER_COMPRESS_TIME_BUDGET_MS = 20_000;
