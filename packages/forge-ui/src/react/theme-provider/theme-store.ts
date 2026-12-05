// External stores for ThemeProvider, read with `useSyncExternalStore`: the
// chosen theme (saved in localStorage, shared across tabs) and the operating
// system's light/dark setting. Neither touches `window` until subscribed or
// read in the browser, so both are safe to import on the server.
import {
  isLocalStorage,
  readStorage,
  writeStorage,
} from '../../internal/storage/index.ts';
import { DARK_QUERY, parseTheme } from '../../internal/theme/index.ts';
import type {
  ResolvedTheme,
  ResolvedThemeConfig,
  Theme,
} from '../../internal/theme/index.ts';

import type { ThemeStore } from './types.ts';

/**
 * The chosen theme. It is read from storage once, then kept in memory, so a
 * choice still works for the session when storage is blocked or full.
 */
export function createThemeStore({
  storageKey,
  defaultTheme,
}: ResolvedThemeConfig): ThemeStore {
  const listeners = new Set<() => void>();
  let current: Theme | undefined;

  const update = (next: Theme) => {
    if (next === current) return;
    current = next;
    for (const listener of listeners) listener();
  };

  // Another tab changed storage. `key` is null when it called `clear()`.
  const onStorage = (event: StorageEvent) => {
    if (!isLocalStorage(event.storageArea)) return;
    if (event.key !== null && event.key !== storageKey) return;
    update(parseTheme(event.newValue) ?? defaultTheme);
  };

  return {
    subscribe(listener) {
      listeners.add(listener);
      if (listeners.size === 1) window.addEventListener('storage', onStorage);

      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
          window.removeEventListener('storage', onStorage);
        }
      };
    },
    getSnapshot() {
      current ??= parseTheme(readStorage(storageKey)) ?? defaultTheme;
      return current;
    },
    setTheme(theme) {
      // Types rule out other values, but plain JavaScript callers can pass one.
      const next = parseTheme(theme);
      if (next === undefined) return;

      writeStorage(storageKey, next);
      update(next);
    },
  };
}

/** The OS dark-mode query, or `null` where `matchMedia` is missing or throws. */
function darkQuery(): MediaQueryList | null {
  try {
    if (typeof window === 'undefined') return null;
    if (typeof window.matchMedia !== 'function') return null;

    return window.matchMedia(DARK_QUERY);
  } catch {
    return null;
  }
}

/** Listens for the OS switching between light and dark. */
export function subscribeToSystemTheme(listener: () => void): () => void {
  const query = darkQuery();

  // Safari before 14 has only the deprecated addListener; it is not supported.
  if (query === null || typeof query.addEventListener !== 'function') {
    return () => undefined;
  }

  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}

/** The OS setting, treated as light when it can't be read. */
export function getSystemTheme(): ResolvedTheme {
  return darkQuery()?.matches === true ? 'dark' : 'light';
}

/** The server can't know the browser's theme, so it renders as unknown. */
export function getServerSnapshot(): undefined {
  return undefined;
}
