import { fileFormats } from "@/config/file-formats";
import { workspaceTools } from "@/config/tools";
import { utilityTools } from "@/config/utility-tools";

export const FILE_ACTIVITY_RETENTION_DAYS = 90;

export const FILE_ACTIVITY_BATCH_MAX = 50;

export const FILE_ACTIVITY_RECENT_LIMIT = 50;

export const OTHER_FORMAT = "other";

const formatLabels: Record<string, string> = {
  ...Object.fromEntries(fileFormats.map((format) => [format.id, format.label])),
  zip: "ZIP",
  txt: "TXT",
  [OTHER_FORMAT]: "Other",
};

const toolNames: Record<string, string> = Object.fromEntries([...workspaceTools, ...utilityTools].map((tool) => [tool.slug, tool.name]));

export const activityFormats = Object.keys(formatLabels);

export const activityTools = Object.keys(toolNames);

export const activityFormatLabel = (format: string) => formatLabels[format] ?? format;

export const activityToolName = (tool: string) => toolNames[tool] ?? tool;
