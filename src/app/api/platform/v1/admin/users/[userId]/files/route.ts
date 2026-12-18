import { platformRoute } from "@/lib/platform/route";
import { adminUserFiles } from "@/services/platform/admin";

export const GET = platformRoute<{ userId: string }>(["users:read"], async ({ params, url }) => adminUserFiles(params.userId, url));
