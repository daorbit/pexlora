import { OTHER_FORMAT, activityFormats } from "@/config/file-activity";
import type { UtilityToolSlug } from "@/config/utility-tools";
import type { WorkspaceToolSlug } from "@/config/tools";
import { detectFormat } from "@/lib/files/detect";
import { extensionOf } from "@/lib/utils/file-name";
import type { FileActivityEvent } from "@/lib/validations/file-activity";

export type ActivityTool = WorkspaceToolSlug | UtilityToolSlug;

type Output = { blob: Blob; name: string };

function formatId(file: { name: string; type: string }) {
  const extension = extensionOf(file.name);
  return detectFormat(file)?.id ?? (activityFormats.includes(extension) ? extension : OTHER_FORMAT);
}

export function describeRun(tool: ActivityTool, sources: File[], { blob, name }: Output): FileActivityEvent {
  return {
    tool,
    from: formatId(sources[0]),
    to: formatId({ name, type: blob.type }),
    files: sources.length,
    inputBytes: sources.reduce((total, file) => total + file.size, 0),
    outputBytes: blob.size,
  };
}
