import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { FEEDBACK_KINDS, FEEDBACK_STATUSES, FEEDBACK_TEXT_LIMITS } from "@/config/feedback";
import { refreshModelInDev } from "@/lib/db/define-model";

const feedbackSchema = new Schema(
  {
    kind: { type: String, enum: FEEDBACK_KINDS, required: true },
    message: { type: String, required: true, maxlength: FEEDBACK_TEXT_LIMITS.message },
    email: { type: String, default: "", maxlength: FEEDBACK_TEXT_LIMITS.email },
    page: { type: String, default: "", maxlength: FEEDBACK_TEXT_LIMITS.page },
    userId: { type: Schema.Types.ObjectId, ref: "User", default: null },
    status: { type: String, enum: FEEDBACK_STATUSES, default: "new" },
  },
  { timestamps: true },
);

feedbackSchema.index({ status: 1, createdAt: -1 });

export type FeedbackDocument = InferSchemaType<typeof feedbackSchema> & {
  _id: mongoose.Types.ObjectId;
};

refreshModelInDev("Feedback");

export const Feedback: Model<FeedbackDocument> =
  (mongoose.models.Feedback as Model<FeedbackDocument>) ?? mongoose.model<FeedbackDocument>("Feedback", feedbackSchema);
