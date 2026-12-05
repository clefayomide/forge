// The external store for ThemeProvider's chosen theme, read with
// `useSyncExternalStore`: saved in localStorage and shared across tabs. It
// doesn't touch `window` until subscribed or read in the browser, so it is
// safe to import on the server. The OS setting is in internal/system-theme.
import {
  isLocalStorage,
  readStorage,
  writeStorage,
} from '../../internal/storage/index.ts';
import { parseTheme } from '../../internal/theme/index.ts';
import type { ResolvedThemeConfig, Theme } from '../../internal/theme/index.ts';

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

/** The server can't know the browser's theme, so it renders as unknown. */
export function getServerSnapshot(): undefined {
  return undefined;
}
