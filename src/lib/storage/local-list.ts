export type LocalList = {
  readRaw: () => string;
  read: () => string[];
  write: (items: string[]) => void;
  subscribe: (listener: () => void) => () => void;
};

export function parseList(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw || "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function createLocalList(storageKey: string, max: number): LocalList {
  const listeners = new Set<() => void>();

  const readRaw = () => {
    try {
      return window.localStorage.getItem(storageKey) ?? "";
    } catch {
      return "";
    }
  };

  return {
    readRaw,
    read: () => parseList(readRaw()),
    write: (items) => {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(items.slice(0, max)));
      } catch {}
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener) => {
      listeners.add(listener);
      const onStorage = (event: StorageEvent) => {
        if (event.key === storageKey) listener();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
  };
}
