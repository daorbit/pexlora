import { platformRoute } from "@/lib/platform/route";
import { feedbackPage } from "@/services/platform/admin";

export const GET = platformRoute(["users:read"], async ({ url }) => feedbackPage(url));
