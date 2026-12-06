import "server-only";
import { isValidObjectId } from "mongoose";
import {
  ADMIN_FEEDBACK_FILTERS,
  ADMIN_FEEDBACK_PAGE_SIZE,
  type AdminFeedbackFilter,
  type FeedbackKind,
  type FeedbackStatus,
} from "@/config/feedback";
import { connectToDatabase } from "@/lib/db/mongoose";
import type { ParsedFeedback } from "@/lib/validations/feedback";
import { Feedback, type FeedbackDocument } from "@/models/Feedback";

export type FeedbackItem = {
  id: string;
  kind: FeedbackKind;
  message: string;
  email: string;
  page: string;
  userId: string | null;
  status: FeedbackStatus;
  createdAt: string;
};

function toItem(feedback: FeedbackDocument): FeedbackItem {
  return {
    id: feedback._id.toString(),
    kind: feedback.kind as FeedbackKind,
    message: feedback.message,
    email: feedback.email,
    page: feedback.page,
    userId: feedback.userId ? feedback.userId.toString() : null,
    status: feedback.status as FeedbackStatus,
    createdAt: new Date(feedback.createdAt).toISOString(),
  };
}

export async function saveFeedback(feedback: ParsedFeedback, userId: string | null) {
  await connectToDatabase();
  await Feedback.create({ ...feedback, userId: userId && isValidObjectId(userId) ? userId : null });
}

const filterQueries: Record<AdminFeedbackFilter, Record<string, unknown>> = {
  all: {},
  new: { status: "new" },
  done: { status: "done" },
};

export async function listAdminFeedback({ filter, page }: { filter: AdminFeedbackFilter; page: number }) {
  await connectToDatabase();
  const query = filterQueries[filter];
  const total = await Feedback.countDocuments(query);
  const pageCount = Math.max(1, Math.ceil(total / ADMIN_FEEDBACK_PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);
  const items = await Feedback.find(query)
    .sort({ createdAt: -1 })
    .skip((current - 1) * ADMIN_FEEDBACK_PAGE_SIZE)
    .limit(ADMIN_FEEDBACK_PAGE_SIZE)
    .lean<FeedbackDocument[]>();
  return { feedback: items.map(toItem), total, page: current, pageCount };
}

export async function countAdminFeedback(): Promise<Record<AdminFeedbackFilter, number>> {
  await connectToDatabase();
  const [all, fresh, done] = await Promise.all(
    ADMIN_FEEDBACK_FILTERS.map((filter) => Feedback.countDocuments(filterQueries[filter])),
  );
  return { all, new: fresh, done };
}

export async function setFeedbackStatus(ids: string[], status: FeedbackStatus) {
  const valid = ids.filter((id) => isValidObjectId(id));
  if (!valid.length) return 0;
  await connectToDatabase();
  return (await Feedback.updateMany({ _id: { $in: valid } }, { $set: { status } })).matchedCount;
}

export async function deleteFeedback(ids: string[]) {
  const valid = ids.filter((id) => isValidObjectId(id));
  if (!valid.length) return 0;
  await connectToDatabase();
  return (await Feedback.deleteMany({ _id: { $in: valid }, status: "done" })).deletedCount;
}
