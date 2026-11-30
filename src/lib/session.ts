// A guest's own wish and reply live only for this visit: kept in sessionStorage (gone when the tab or browser closes)
// and cleared when the page is refreshed. Never throws (private browsing can block storage).

function reloaded() {
  try {
    const nav = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    return nav?.type === "reload";
  } catch {
    return false;
  }
}

/** Reads a saved value, or null. After a refresh the old value is removed first. */
export function sessionRead(key: string) {
  try {
    if (reloaded() && !cleared.has(key)) {
      cleared.add(key);
      sessionStorage.removeItem(key);
      return null;
    }
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export function sessionWrite(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value);
  } catch {}
}

export function sessionRemove(key: string) {
  try {
    sessionStorage.removeItem(key);
  } catch {}
}

const cleared = new Set<string>();
