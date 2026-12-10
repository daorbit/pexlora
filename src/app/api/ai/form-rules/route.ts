import { withApiErrors } from "@/lib/api/errors";
import { readJsonBody } from "@/lib/api/json-body";
import { consumeAiQuota } from "@/lib/api/quota";
import { readFormRules } from "@/lib/ai/features/read-form-rules";
import { formNoticeSchema } from "@/lib/validations/ai";

export const POST = withApiErrors(async (request) => {
  const { notice } = await readJsonBody(request, formNoticeSchema);
  const quotaRemaining = await consumeAiQuota(request);
  return Response.json({ ...(await readFormRules(notice)), quotaRemaining });
});
