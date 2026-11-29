import "server-only";
import { isValidObjectId } from "mongoose";
import { newTrialEnd } from "@/lib/auth/plan";
import { connectToDatabase } from "@/lib/db/mongoose";
import { User } from "@/models/User";

export async function findUserByIdWithPassword(id: string) {
  if (!isValidObjectId(id)) return null;
  await connectToDatabase();
  return User.findById(id).select("+passwordHash").lean();
}

const SESSION_USER_FIELDS = "name email avatarUrl googleId passwordHash createdAt role limits plan trialEndsAt sessionVersion status";

export async function isAccountSuspended(id: string) {
  if (!isValidObjectId(id)) return false;
  await connectToDatabase();
  const user = await User.findById(id).select("status").lean();
  return user?.status === "suspended";
}

export async function findSessionUser(id: string) {
  if (!isValidObjectId(id)) return null;
  await connectToDatabase();
  return User.findById(id).select(SESSION_USER_FIELDS).lean();
}

export async function findUserLimits(id: string) {
  if (!isValidObjectId(id)) return null;
  await connectToDatabase();
  return User.findById(id).select("limits plan trialEndsAt").lean();
}

const ACTIVITY_GRANULARITY_MS = 60 * 60 * 1000;

export async function touchLastActive(id: string) {
  if (!isValidObjectId(id)) return;
  await connectToDatabase();
  const now = new Date();
  await User.updateOne(
    { _id: id, $or: [{ lastActiveAt: null }, { lastActiveAt: { $lt: new Date(now.getTime() - ACTIVITY_GRANULARITY_MS) } }] },
    { $set: { lastActiveAt: now } },
  );
}

export async function updateUserName(id: string, name: string) {
  await connectToDatabase();
  await User.updateOne({ _id: id }, { $set: { name } });
}

export async function updateUserPassword(id: string, passwordHash: string) {
  await connectToDatabase();
  const user = await User.findByIdAndUpdate(
    id,
    { $set: { passwordHash }, $inc: { sessionVersion: 1 } },
    { returnDocument: "after" },
  )
    .select("sessionVersion")
    .lean();
  return user?.sessionVersion ?? 0;
}

export async function findUserByEmailWithPassword(email: string) {
  await connectToDatabase();
  return User.findOne({ email: email.toLowerCase() })
    .select("+passwordHash")
    .lean();
}

export async function emailExists(email: string) {
  await connectToDatabase();
  return Boolean(await User.exists({ email: email.toLowerCase() }));
}

export async function createUser(data: {
  name: string;
  email: string;
  passwordHash: string;
}) {
  await connectToDatabase();
  return User.create({ ...data, trialEndsAt: newTrialEnd() });
}

export type GoogleProfile = {
  googleId: string;
  email: string;
  name: string;
  avatarUrl?: string;
};

export async function linkGoogleAccount(userId: string, profile: GoogleProfile) {
  await connectToDatabase();
  const owner = await User.findOne({ googleId: profile.googleId }).select("_id").lean();
  if (owner && owner._id.toString() !== userId) return false;

  const user = await User.findById(userId);
  if (!user) return false;

  user.googleId = profile.googleId;
  if (!user.avatarUrl && profile.avatarUrl) user.avatarUrl = profile.avatarUrl;
  await user.save();
  return true;
}

export async function findOrCreateGoogleUser(profile: GoogleProfile) {
  await connectToDatabase();
  const email = profile.email.toLowerCase();

  const linked = await User.findOne({ googleId: profile.googleId }).lean();
  if (linked) return { user: linked, isNew: false };

  const existing = await User.findOneAndUpdate(
    { email },
    { $set: { googleId: profile.googleId, avatarUrl: profile.avatarUrl } },
    { returnDocument: "after" },
  ).lean();
  if (existing) return { user: existing, isNew: false };

  const created = await User.create({
    name: profile.name,
    email,
    googleId: profile.googleId,
    avatarUrl: profile.avatarUrl,
    trialEndsAt: newTrialEnd(),
  });
  return { user: created.toObject(), isNew: true };
}
