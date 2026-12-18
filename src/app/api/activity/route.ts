import { ApiError, withApiErrors } from "@/lib/api/errors";
import { assertApiRateLimit } from "@/lib/api/quota";
import { getSession } from "@/lib/auth/session";
import { fileActivitySchema } from "@/lib/validations/file-activity";
import { recordFileActivity } from "@/services/file-activity.service";
import { usageKeys } from "@/services/usage.service";

export const POST = withApiErrors(async (request) => {
  const session = await getSession();
  if (!session) return new Response(null, { status: 204 });
  await assertApiRateLimit(request, "fileActivity", usageKeys.user(session.userId));
  const parsed = fileActivitySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) throw new ApiError("Invalid activity.");
  await recordFileActivity(session.userId, parsed.data.events);
  return new Response(null, { status: 204 });
});
