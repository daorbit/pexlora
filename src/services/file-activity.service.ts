import "server-only";
import { activityFormatLabel, activityToolName, FILE_ACTIVITY_RECENT_LIMIT, FILE_ACTIVITY_RETENTION_DAYS } from "@/config/file-activity";
import { connectToDatabase } from "@/lib/db/mongoose";
import type { FileActivityEvent } from "@/lib/validations/file-activity";
import { FileActivity } from "@/models/FileActivity";
import type { UsageRange } from "@/services/usage-history.service";

type Totals = { runs: number; files: number; inputBytes: number; outputBytes: number };

const ZERO: Totals = { runs: 0, files: 0, inputBytes: 0, outputBytes: 0 };

const sums = {
  runs: { $sum: 1 },
  files: { $sum: "$files" },
  inputBytes: { $sum: "$inputBytes" },
  outputBytes: { $sum: "$outputBytes" },
};

export async function recordFileActivity(userId: string, events: FileActivityEvent[]) {
  await connectToDatabase();
  await FileActivity.insertMany(events.map((event) => ({ ...event, userId })));
}

export async function getFileActivity(userId: string, range: UsageRange) {
  await connectToDatabase();
  const createdAt: Record<string, Date> = { $lte: new Date(`${range.to}T23:59:59.999Z`) };
  if (range.from) createdAt.$gte = new Date(`${range.from}T00:00:00.000Z`);
  const match = { userId, createdAt };

  const [summary, recent] = await Promise.all([
    FileActivity.aggregate<{
      totals: Totals[];
      tools: (Totals & { _id: string })[];
      conversions: (Totals & { _id: { from: string; to: string } })[];
    }>([
      { $match: match },
      {
        $facet: {
          totals: [{ $group: { _id: null, ...sums } }, { $project: { _id: 0 } }],
          tools: [{ $group: { _id: "$tool", ...sums } }, { $sort: { files: -1, _id: 1 } }],
          conversions: [{ $group: { _id: { from: "$from", to: "$to" }, ...sums } }, { $sort: { files: -1, _id: 1 } }],
        },
      },
    ]),
    FileActivity.find(match).sort({ createdAt: -1 }).limit(FILE_ACTIVITY_RECENT_LIMIT).lean(),
  ]);

  return {
    ...range,
    retentionDays: FILE_ACTIVITY_RETENTION_DAYS,
    totals: summary[0]?.totals[0] ?? ZERO,
    tools: (summary[0]?.tools ?? []).map(({ _id, ...totals }) => ({ tool: activityToolName(_id), ...totals })),
    conversions: (summary[0]?.conversions ?? []).map(({ _id, ...totals }) => ({
      from: activityFormatLabel(_id.from),
      to: activityFormatLabel(_id.to),
      ...totals,
    })),
    recent: recent.map((event) => ({
      id: event._id.toString(),
      tool: activityToolName(event.tool),
      from: activityFormatLabel(event.from),
      to: activityFormatLabel(event.to),
      files: event.files,
      inputBytes: event.inputBytes,
      outputBytes: event.outputBytes,
      at: new Date(event.createdAt).toISOString(),
    })),
  };
}

export async function clearFileActivity(userId: string) {
  await connectToDatabase();
  await FileActivity.deleteMany({ userId });
}
