// Browser conditions for the theme tests (ThemeProvider, the inline script,
// the storage guard): the OS light/dark setting, blocked or full storage, a
// missing `matchMedia`, and running the inline script the way a page does.
// Call `resetThemeEnvironment()` after each test.
import { runInThisContext } from 'node:vm';
import { vi } from 'vitest';

import type { SystemThemeControl } from './types.ts';

const restorers: (() => void)[] = [];

/** Replaces a property on `window` until `resetThemeEnvironment()`. */
function override(name: string, descriptor: PropertyDescriptor): void {
  const own = Object.getOwnPropertyDescriptor(window, name);

  Object.defineProperty(window, name, { configurable: true, ...descriptor });
  restorers.push(() => {
    if (own) Object.defineProperty(window, name, own);
    else Reflect.deleteProperty(window, name);
  });
}

/**
 * Records, in order, each time <html> gets or loses the `dark` class or the
 * theme-switching attribute (which turns transitions off). Call the returned
 * function to stop and read them: `['switching on', 'dark', 'switching off']`.
 */
export function recordThemeSwitches(): () => string[] {
  const root = document.documentElement;
  const changes: string[] = [];
  // Each record is one change, so the attribute's state flips every time
  // (happy-dom reports no old value when an attribute is removed).
  let switching = root.hasAttribute('data-forge-theme-switching');
  const read = (records: MutationRecord[]) => {
    for (const { attributeName, oldValue } of records) {
      if (attributeName === 'class') {
        const dark = root.classList.contains('dark');
        const wasDark = /(^|\s)dark(\s|$)/.test(oldValue ?? '');
        if (dark !== wasDark) changes.push(dark ? 'dark' : 'light');
      } else {
        switching = !switching;
        changes.push(`switching ${switching ? 'on' : 'off'}`);
      }
    }
  };
  const observer = new MutationObserver(read);
  observer.observe(root, {
    attributeFilter: ['class', 'data-forge-theme-switching'],
    attributeOldValue: true,
  });

  return () => {
    read(observer.takeRecords());
    observer.disconnect();
    return changes;
  };
}

/** Sets the OS to light or dark mode, with a way to switch it while a test runs. */
export function mockSystemTheme(dark: boolean): SystemThemeControl {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  let matches = dark;

  const query = (media: string) =>
    ({
      media,
      get matches() {
        return media === '(prefers-color-scheme: dark)' && matches;
      },
      addEventListener: (_: string, listener: () => void) =>
        listeners.add(listener),
      removeEventListener: (_: string, listener: () => void) =>
        listeners.delete(listener),
    }) as unknown as MediaQueryList;

  override('matchMedia', { value: query, writable: true });

  return {
    set(next) {
      matches = next;
      for (const listener of [...listeners]) {
        listener({ matches: next } as MediaQueryListEvent);
      }
    },
    listenerCount: () => listeners.size,
  };
}

/** Removes `window.matchMedia`, as in some test environments and embedded browsers. */
export function removeMatchMedia(): void {
  override('matchMedia', { value: undefined, writable: true });
}

/** Makes `matchMedia` throw, as some sandboxed contexts do. */
export function breakMatchMedia(): void {
  override('matchMedia', {
    value: () => {
      throw new TypeError('matchMedia is not available');
    },
    writable: true,
  });
}

/** Makes reading `window.localStorage` throw, as browsers do when site data is blocked. */
export function blockStorage(): void {
  override('localStorage', {
    get() {
      throw new DOMException('The operation is insecure.', 'SecurityError');
    },
  });
}

/**
 * Puts a wrapper around the real localStorage, with some methods replaced.
 * (`vi.spyOn` on happy-dom's storage doesn't restore cleanly.)
 */
function patchStorage(patch: Partial<Storage>): void {
  const real = window.localStorage;
  const wrapper = {
    get length() {
      return real.length;
    },
    key: (index: number) => real.key(index),
    getItem: (key: string) => real.getItem(key),
    setItem: (key: string, value: string) => real.setItem(key, value),
    removeItem: (key: string) => real.removeItem(key),
    clear: () => real.clear(),
    ...patch,
  };

  override('localStorage', { get: () => wrapper });
}

/** Makes `getItem` throw while the storage object itself is reachable. */
export function failStorageReads(): void {
  patchStorage({
    getItem: () => {
      throw new DOMException('The operation is insecure.', 'SecurityError');
    },
  });
}

/** Makes every write throw, as a full (or read-only) storage does. */
export function failStorageWrites(): void {
  patchStorage({
    setItem: () => {
      throw new DOMException(
        'The quota has been exceeded.',
        'QuotaExceededError',
      );
    },
  });
}

/** Counts writes to localStorage (they still happen); returns the count so far. */
export function countStorageWrites(): () => number {
  const real = window.localStorage;
  let count = 0;

  patchStorage({
    setItem: (key: string, value: string) => {
      count += 1;
      real.setItem(key, value);
    },
  });

  return () => count;
}

/**
 * Another tab changing (or, with `key: null`, clearing) localStorage, or with
 * `area: 'session'`, another same-origin frame changing sessionStorage.
 */
export function storageEventFromAnotherTab(
  key: string | null,
  newValue: string | null,
  area: 'local' | 'session' = 'local',
): StorageEvent {
  const storageArea =
    area === 'local' ? window.localStorage : window.sessionStorage;

  return new StorageEvent('storage', { key, newValue, storageArea });
}

/**
 * Runs the inline theme script in the global scope, as a classic `<script>`
 * in `<head>` would. (happy-dom doesn't execute inserted script elements.)
 */
export function runInlineScript(source: string): void {
  runInThisContext(source);
}

/** Undoes every override, mock, stored value and the `dark` class. */
export function resetThemeEnvironment(): void {
  while (restorers.length > 0) restorers.pop()?.();
  vi.restoreAllMocks();
  window.localStorage.clear();
  document.documentElement.classList.remove('dark');
}
