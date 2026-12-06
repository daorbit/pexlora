import type { WorkspaceToolSlug } from "@/config/tools";
import type { ParamUpdates } from "@/lib/url/search-params";

const SETTINGS_KEY = "pexlora-tool-settings";

type SavedSettings = Partial<Record<WorkspaceToolSlug, string>>;

function readAll(): SavedSettings {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(SETTINGS_KEY) ?? "{}");
    return parsed && typeof parsed === "object" ? (parsed as SavedSettings) : {};
  } catch {
    return {};
  }
}

export function readToolSettings(tool: WorkspaceToolSlug) {
  const saved = readAll()[tool];
  return typeof saved === "string" ? saved : "";
}

export function saveToolSettings(tool: WorkspaceToolSlug, updates: ParamUpdates) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(updates)) {
    if (value) params.set(key, value);
  }
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...readAll(), [tool]: params.toString() }));
  } catch {}
}
