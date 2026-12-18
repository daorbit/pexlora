import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { FILE_ACTIVITY_RETENTION_DAYS } from "@/config/file-activity";
import { refreshModelInDev } from "@/lib/db/define-model";

const fileActivitySchema = new Schema({
  userId: { type: String, required: true },
  tool: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  files: { type: Number, default: 1 },
  inputBytes: { type: Number, default: 0 },
  outputBytes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now, expires: FILE_ACTIVITY_RETENTION_DAYS * 86_400 },
});

fileActivitySchema.index({ userId: 1, createdAt: -1 });

export type FileActivityDocument = InferSchemaType<typeof fileActivitySchema>;

refreshModelInDev("FileActivity");

export const FileActivity: Model<FileActivityDocument> =
  (mongoose.models.FileActivity as Model<FileActivityDocument>) ??
  mongoose.model<FileActivityDocument>("FileActivity", fileActivitySchema);
