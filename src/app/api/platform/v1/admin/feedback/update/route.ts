import { platformRoute } from "@/lib/platform/route";
import { readBody, updateFeedback } from "@/services/platform/admin";

export const POST = platformRoute(["reviews:moderate"], async ({ request }) => updateFeedback(await readBody(request)));
