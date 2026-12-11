import { platformRoute } from "@/lib/platform/route";
import { adminUserUsage } from "@/services/platform/admin";

export const GET = platformRoute<{ userId: string }>(["users:read"], async ({ params, url }) => adminUserUsage(params.userId, url));
