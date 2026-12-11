import "server-only";
import { connectToDatabase } from "@/lib/db/mongoose";
import { UsageHistory } from "@/models/UsageHistory";

export type UsageKind = "files" | "ai";
export type UsageCounts = { files: number; ai: number };
export type UsageDay = UsageCounts & { day: string };
export type UsageRange = { from: string | null; to: string };

const ZERO: UsageCounts = { files: 0, ai: 0 };

export async function recordUsage(userId: string, kind: UsageKind) {
  await connectToDatabase();
  const day = new Date().toISOString().slice(0, 10);
  await UsageHistory.updateOne({ userId, day }, { $inc: { [kind]: 1 } }, { upsert: true });
}

export async function getUsageTotals(userIds: string[]) {
  if (userIds.length === 0) return new Map<string, UsageCounts>();
  await connectToDatabase();
  const rows = await UsageHistory.aggregate<{ _id: string; files: number; ai: number }>([
    { $match: { userId: { $in: userIds } } },
    { $group: { _id: "$userId", files: { $sum: "$files" }, ai: { $sum: "$ai" } } },
  ]);
  return new Map(rows.map((row) => [row._id, { files: row.files, ai: row.ai }]));
}

export async function getUsageHistory(userId: string, range: UsageRange) {
  await connectToDatabase();
  const day: Record<string, string> = { $lte: range.to };
  if (range.from) day.$gte = range.from;
  const rows = await UsageHistory.find({ userId, day }).select("day files ai").sort({ day: -1 }).lean();
  const days: UsageDay[] = rows.map((row) => ({ day: row.day, files: row.files ?? 0, ai: row.ai ?? 0 }));
  const totals = days.reduce((sum, row) => ({ files: sum.files + row.files, ai: sum.ai + row.ai }), ZERO);
  return { ...range, totals, days };
}

export async function clearUsageHistory(userId: string) {
  await connectToDatabase();
  await UsageHistory.deleteMany({ userId });
}
