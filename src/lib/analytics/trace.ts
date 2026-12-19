import { analyticsConfig } from "@/config/analytics";
import { normalizePath } from "@/lib/analytics/normalize-path";
import { readTraceUserId } from "@/lib/analytics/trace-user";
import { apiRequest } from "@/services/api-client";

export type TraceParams = Record<string, string | number | boolean>;

export type TraceRoute = { src?: string; dest?: string };

type Trace = {
  userId: string;
  src: string;
  action: string;
  dest?: string;
  params?: TraceParams;
};

export async function trace({ userId, src, action, dest = src, params = {} }: Trace) {
  try {
    await apiRequest(`${analyticsConfig.traceUrl}/${encodeURIComponent(userId)}/new`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ src: normalizePath(src), action, dest: normalizePath(dest), params }),
      keepalive: true,
    });
  } catch {}
}

export function traceAction(action: string, params?: TraceParams, route: TraceRoute = {}) {
  try {
    const { pathname } = window.location;
    void trace({ userId: readTraceUserId(), src: route.src ?? pathname, dest: route.dest ?? pathname, action, params });
  } catch {}
}
