import { z } from "zod";
import { activityFormats, activityTools, FILE_ACTIVITY_BATCH_MAX } from "@/config/file-activity";

const format = z.enum(activityFormats as [string, ...string[]]);
const bytes = z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);

export const fileActivitySchema = z.object({
  events: z
    .array(
      z.object({
        tool: z.enum(activityTools as [string, ...string[]]),
        from: format,
        to: format,
        files: z.number().int().min(1).max(FILE_ACTIVITY_BATCH_MAX),
        inputBytes: bytes,
        outputBytes: bytes,
      }),
    )
    .min(1)
    .max(FILE_ACTIVITY_BATCH_MAX),
});

export type FileActivityEvent = z.infer<typeof fileActivitySchema>["events"][number];
