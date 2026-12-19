const STORAGE_KEY = "pexlora-last-path";

let current: string | null = null;
let previous: string | null = null;
let tracedDest: string | null = null;

function readLastPath() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveLastPath(pathname: string) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, pathname);
  } catch {}
}

export function markVisitTraced(dest: string) {
  tracedDest = dest;
}

export function isVisitTraced(pathname: string) {
  const traced = tracedDest === pathname;
  tracedDest = null;
  return traced;
}

export function visitPath(pathname: string) {
  if (pathname !== current) {
    previous = current ?? readLastPath();
    current = pathname;
    saveLastPath(pathname);
  }
  return previous ?? pathname;
}
