import "server-only";
import { isValidObjectId } from "mongoose";
import { ADMIN_USERS_PAGE_SIZE, type UserRole } from "@/config/roles";
import { connectToDatabase } from "@/lib/db/mongoose";
import {
  customLimits,
  effectiveLimits,
  effectiveRole,
  isOwner,
  type CustomLimits,
  type UserLimits,
} from "@/lib/auth/roles";
import { activePlan, type ActivePlan } from "@/lib/auth/plan";
import { escapeRegex } from "@/lib/utils/escape-regex";
import type { PlanId, PurchaseStatus } from "@/config/plans";
import { Purchase } from "@/models/Purchase";
import { User, type UserDocument } from "@/models/User";
import {
  aiUsageKey,
  clearAllUsage,
  clearUsageToday,
  getUsageTodayByKey,
  usageKeys,
} from "@/services/usage.service";
import { clearFileActivity } from "@/services/file-activity.service";
import { clearUsageHistory, getUsageTotals, type UsageCounts } from "@/services/usage-history.service";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  owner: boolean;
  hasGoogle: boolean;
  hasPassword: boolean;
  joined: string;
  usage: UserLimits;
  totals: UsageCounts;
  limits: UserLimits;
  custom: CustomLimits;
  plan: ActivePlan | null;
  lapsedPlan: boolean;
  status: "active" | "suspended";
};

export type AdminPurchase = {
  id: string;
  plan: PlanId;
  amount: number;
  currency: string;
  status: PurchaseStatus;
  orderId: string;
  paymentId: string | null;
  createdAt: string;
  paidAt: string | null;
  refundedAt: string | null;
};

type UserRow = Pick<UserDocument, "_id" | "name" | "email" | "avatarUrl" | "googleId" | "role" | "limits" | "plan" | "createdAt"> & {
  passwordHash?: string | null;
  status?: string | null;
};

const ROW_FIELDS = "name email avatarUrl googleId role limits plan status createdAt +passwordHash";

const usageKeysFor = (id: string) => [usageKeys.user(id), aiUsageKey(usageKeys.user(id))];

function toAdminUser(user: UserRow, usage: Map<string, number>, totals: Map<string, UsageCounts>): AdminUser {
  const id = user._id.toString();
  const [filesKey, aiKey] = usageKeysFor(id);
  return {
    id,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl ?? undefined,
    role: effectiveRole(user),
    owner: isOwner(user.email),
    hasGoogle: Boolean(user.googleId),
    hasPassword: Boolean(user.passwordHash),
    joined: new Date(user.createdAt).toISOString(),
    usage: { files: usage.get(filesKey) ?? 0, ai: usage.get(aiKey) ?? 0 },
    totals: totals.get(id) ?? { files: 0, ai: 0 },
    limits: effectiveLimits(user),
    custom: customLimits(user),
    plan: activePlan(user),
    lapsedPlan: user.plan?.tier === "pro" && !activePlan(user),
    status: user.status === "suspended" ? "suspended" : "active",
  };
}

async function withUsage(users: UserRow[]) {
  const ids = users.map((user) => user._id.toString());
  const [usage, totals] = await Promise.all([getUsageTodayByKey(ids.flatMap(usageKeysFor)), getUsageTotals(ids)]);
  return users.map((user) => toAdminUser(user, usage, totals));
}

function searchFilter(query: string): Record<string, unknown> {
  const term = query.trim();
  if (!term) return {};
  const pattern = new RegExp(escapeRegex(term), "i");
  return { $or: [{ name: pattern }, { email: pattern }] };
}

export async function listAdminUsers({ query = "", page = 1 }: { query?: string; page?: number }) {
  await connectToDatabase();
  const filter = searchFilter(query);
  const total = await User.countDocuments(filter);
  const pageCount = Math.max(1, Math.ceil(total / ADMIN_USERS_PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);

  const users = await User.find(filter)
    .select(ROW_FIELDS)
    .sort({ createdAt: -1 })
    .skip((current - 1) * ADMIN_USERS_PAGE_SIZE)
    .limit(ADMIN_USERS_PAGE_SIZE)
    .lean<UserRow[]>();

  return { users: await withUsage(users), total, page: current, pageCount };
}

export async function getAdminUser(id: string) {
  if (!isValidObjectId(id)) return null;
  await connectToDatabase();
  const user = await User.findById(id).select(ROW_FIELDS).lean<UserRow>();
  if (!user) return null;
  const [adminUser] = await withUsage([user]);
  return adminUser ?? null;
}

export async function listAdminPurchases(userId: string): Promise<AdminPurchase[]> {
  if (!isValidObjectId(userId)) return [];
  await connectToDatabase();
  const purchases = await Purchase.find({ userId }).sort({ createdAt: -1 }).limit(100).lean();
  return purchases.map((purchase) => ({
    id: purchase._id.toString(),
    plan: purchase.plan,
    amount: purchase.amount,
    currency: purchase.currency,
    status: purchase.status,
    orderId: purchase.razorpayOrderId,
    paymentId: purchase.razorpayPaymentId ?? null,
    createdAt: new Date(purchase.createdAt).toISOString(),
    paidAt: purchase.paidAt ? new Date(purchase.paidAt).toISOString() : null,
    refundedAt: purchase.refundedAt ? new Date(purchase.refundedAt).toISOString() : null,
  }));
}

export async function setUserRole(id: string, role: UserRole) {
  await connectToDatabase();
  await User.updateOne({ _id: id }, { $set: { role } });
}

export async function setUserLimits(id: string, limits: CustomLimits) {
  await connectToDatabase();
  await User.updateOne({ _id: id }, { $set: { "limits.files": limits.files, "limits.ai": limits.ai } });
}

export async function resetUserUsageToday(id: string) {
  await clearUsageToday(usageKeysFor(id));
}

export type AccountStatus = "active" | "suspended";

export async function setUserStatus(id: string, status: AccountStatus, reason: string) {
  await connectToDatabase();
  const update: Record<string, unknown> = { $set: { status, statusReason: reason.slice(0, 300), statusChangedAt: new Date() } };
  if (status === "suspended") update.$inc = { sessionVersion: 1 };
  await User.updateOne({ _id: id }, update);
}

export async function deleteUserAccount(id: string) {
  await connectToDatabase();
  await Promise.all([User.deleteOne({ _id: id }), clearAllUsage(usageKeysFor(id)), clearUsageHistory(id), clearFileActivity(id)]);
}
