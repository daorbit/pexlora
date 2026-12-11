import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { refreshModelInDev } from "@/lib/db/define-model";

const usageHistorySchema = new Schema({
  userId: { type: String, required: true },
  day: { type: String, required: true },
  files: { type: Number, default: 0 },
  ai: { type: Number, default: 0 },
});

usageHistorySchema.index({ userId: 1, day: 1 }, { unique: true });

export type UsageHistoryDocument = InferSchemaType<typeof usageHistorySchema>;

refreshModelInDev("UsageHistory");

export const UsageHistory: Model<UsageHistoryDocument> =
  (mongoose.models.UsageHistory as Model<UsageHistoryDocument>) ??
  mongoose.model<UsageHistoryDocument>("UsageHistory", usageHistorySchema);
