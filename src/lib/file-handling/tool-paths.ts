import { toolBehaviors } from "@/components/workspace/toolBehaviors";
import { formatsOfKinds, type FileKind } from "@/config/file-formats";
import { runsInBrowser } from "@/lib/files/detect";
import { textToolIconSrc, textTools } from "@/config/text-tools";
import { toolIconSrc, workspaceTools, type WorkspaceTool } from "@/config/tools";
import { utilityToolIconSrc, utilityTools } from "@/config/utility-tools";
import { fileHandlingCopy, type HandlingPath } from "@/content/file-handling";

export type HandledTool = { key: string; name: string; href: string; iconSrc: string; note?: string };

const mixedNotes: Partial<Record<string, string>> = fileHandlingCopy.mixedNotes;
const utilityNotes: Partial<Record<string, string>> = fileHandlingCopy.utilityNotes;

export function pathOf(tool: WorkspaceTool): HandlingPath {
  if (tool.category === "ai") return "ai";
  if (mixedNotes[tool.slug]) return "mixed";
  return toolBehaviors[tool.slug].localCapable ? "device" : "server";
}

export function pathForKinds(tool: WorkspaceTool, kinds?: FileKind[]): HandlingPath {
  const path = pathOf(tool);
  if (path !== "mixed" || !kinds?.length) return path;
  const localCapable = Boolean(toolBehaviors[tool.slug].localCapable);
  return formatsOfKinds(kinds).every((format) => runsInBrowser(format, localCapable)) ? "device" : path;
}

export function toolsByPath(): Record<HandlingPath, HandledTool[]> {
  const groups: Record<HandlingPath, HandledTool[]> = { device: [], mixed: [], server: [], ai: [] };

  for (const tool of workspaceTools) {
    groups[pathOf(tool)].push({
      key: tool.slug,
      name: tool.name,
      href: tool.href,
      iconSrc: toolIconSrc(tool.slug),
      note: mixedNotes[tool.slug],
    });
  }
  for (const tool of utilityTools) {
    const note = utilityNotes[tool.slug];
    groups[note ? "ai" : "device"].push({ key: tool.slug, name: tool.name, href: tool.href, iconSrc: utilityToolIconSrc(tool.slug), note });
  }
  for (const tool of textTools) {
    groups.ai.push({ key: tool.slug, name: tool.name, href: tool.href, iconSrc: textToolIconSrc(tool.slug) });
  }

  return groups;
}
