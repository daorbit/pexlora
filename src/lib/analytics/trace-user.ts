import { readUserId } from "@/lib/auth/signed-in";

const STORAGE_KEY = "pexlora-anonymous-id";

let memoryId: string | null = null;

function createAnonymousId() {
  const unique = window.isSecureContext ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  return `anon-${unique}`;
}

function readAnonymousId() {
  if (memoryId) return memoryId;
  try {
    memoryId = window.localStorage.getItem(STORAGE_KEY);
  } catch {}
  if (memoryId) return memoryId;

  memoryId = createAnonymousId();
  try {
    window.localStorage.setItem(STORAGE_KEY, memoryId);
  } catch {}
  return memoryId;
}

export const readTraceUserId = () => readUserId() ?? readAnonymousId();
