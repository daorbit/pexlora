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
  dest: string;
  params: TraceParams;
};

const queue: Trace[] = [];
let sending = false;
let flushesOnLeave = false;

async function send({ userId, src, action, dest, params }: Trace) {
  try {
    await apiRequest(`${analyticsConfig.traceUrl}/${encodeURIComponent(userId)}/new`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ src: normalizePath(src), action, dest: normalizePath(dest), params }),
      keepalive: true,
      signal: AbortSignal.timeout(analyticsConfig.traceTimeoutMs),
    });
  } catch {}
}

async function sendInOrder() {
  if (sending) return;
  sending = true;
  for (let next = queue.shift(); next; next = queue.shift()) await send(next);
  sending = false;
}

function flushOnLeave() {
  if (flushesOnLeave) return;
  flushesOnLeave = true;
  window.addEventListener("pagehide", () => queue.splice(0).forEach((item) => void send(item)));
}

export function traceAction(action: string, params: TraceParams = {}, route: TraceRoute = {}) {
  try {
    const { pathname } = window.location;
    queue.push({ userId: readTraceUserId(), src: route.src ?? pathname, dest: route.dest ?? pathname, action, params });
    flushOnLeave();
    void sendInOrder();
  } catch {}
}
