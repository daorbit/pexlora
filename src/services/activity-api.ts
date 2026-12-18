import { routes } from "@/config/site";
import { readSignedIn } from "@/lib/auth/signed-in";
import type { FileActivityEvent } from "@/lib/validations/file-activity";
import { apiRequest } from "@/services/api-client";

export function reportFileActivity(events: FileActivityEvent[]) {
  if (!events.length || !readSignedIn()) return;
  apiRequest(routes.activityApi, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ events }),
    keepalive: true,
  }).catch((error) => console.warn("File activity wasn't recorded", error));
}
