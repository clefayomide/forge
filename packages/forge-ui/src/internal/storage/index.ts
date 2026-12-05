// Guarded access to `window.localStorage`. Every read and write goes through
// here, because storage is not always there: there is no `window` on the
// server, and browsers throw a `SecurityError` from the `localStorage` getter
// itself when site data is blocked (privacy settings, sandboxed or
// third-party iframes). Writes can also throw `QuotaExceededError`.

const PROBE_KEY = '__forge_storage_probe__';

// Only a successful probe is remembered: storage that is unavailable now (on
// the server, or blocked) is checked again next time, and storage that later
// fails is caught by the try/catch around each read and write.
let confirmed = false;

/**
 * Whether `window.localStorage` can be written. Probes with a write and a
 * delete, because some browsers allow reads but reject every write.
 */
export function isStorageAvailable(): boolean {
  if (confirmed) return true;

  try {
    if (typeof window === 'undefined') return false;

    // Reading the property can throw, so it is inside the try.
    const storage = window.localStorage;

    storage.setItem(PROBE_KEY, PROBE_KEY);
    storage.removeItem(PROBE_KEY);
    confirmed = true;
  } catch {
    return false;
  }

  return true;
}

/**
 * The stored value, or `null` when it is missing or storage can't be read.
 * Reads don't wait for the write probe: full storage still reads, and the
 * inline theme script reads it the same way.
 */
export function readStorage(key: string): string | null {
  try {
    if (typeof window === 'undefined') return null;

    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Stores `value`; returns `false` instead of throwing when it can't. */
export function writeStorage(key: string, value: string): boolean {
  if (!isStorageAvailable()) return false;

  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Whether a `storage` event's area is `localStorage`. The event also fires for
 * `sessionStorage` changes made by other same-origin frames.
 */
export function isLocalStorage(area: Storage | null): boolean {
  try {
    return area !== null && area === window.localStorage;
  } catch {
    return false;
  }
}
