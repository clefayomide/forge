'use client';

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
} from 'react';

import { setDarkClass } from '../../internal/dark-class/index.ts';
import {
  getSystemTheme,
  subscribeToSystemTheme,
} from '../../internal/system-theme/index.ts';
import { resolveThemeConfig, THEMES } from '../../internal/theme/index.ts';

import { createThemeStore, getServerSnapshot } from './theme-store.ts';
import type { ThemeProviderProps, UseThemeResult } from './types.ts';

const ThemeContext = createContext<UseThemeResult | null>(null);

// Layout effect in the browser, so the class changes before paint; plain
// effect on the server, where layout effects don't run (and React 18 warns).
const useBrowserLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Holds the light, dark or system theme for the app: saves the user's choice
 * in localStorage, follows the operating system for `system`, keeps tabs in
 * sync, and sets the `dark` class on `<html>`. Renders no element. CSS
 * transitions are off for the moment the theme changes (unless
 * `disableTransitionOnChange` is `false`), so the whole page switches
 * together.
 *
 * During server rendering and hydration the theme is `undefined`, so the
 * server and browser render the same markup. Pair it with `getThemeScript`
 * (from `/theme-script`) so server-rendered pages don't flash the wrong theme.
 */
export function ThemeProvider({
  children,
  storageKey,
  defaultTheme,
  disableTransitionOnChange = true,
}: ThemeProviderProps) {
  const config = resolveThemeConfig({ storageKey, defaultTheme });
  const key = config.storageKey;
  const fallback = config.defaultTheme;
  // The store holds the session's choice, so it's kept until the config changes.
  const store = useMemo(
    () => createThemeStore({ storageKey: key, defaultTheme: fallback }),
    [key, fallback],
  );

  const theme = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    getServerSnapshot,
  );
  const systemTheme = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemTheme,
    getServerSnapshot,
  );
  const resolvedTheme = theme === 'system' ? systemTheme : theme;

  useBrowserLayoutEffect(() => {
    if (resolvedTheme === undefined) return;

    setDarkClass(resolvedTheme === 'dark', disableTransitionOnChange);
  }, [resolvedTheme, disableTransitionOnChange]);

  const value = useMemo<UseThemeResult>(
    () => ({ theme, resolvedTheme, setTheme: store.setTheme, themes: THEMES }),
    [theme, resolvedTheme, store],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

/**
 * The current theme and a setter, from the nearest `ThemeProvider`. `theme`
 * and `resolvedTheme` are `undefined` until hydration finishes, so render a
 * neutral state for that moment.
 */
export function useTheme(): UseThemeResult {
  const value = useContext(ThemeContext);

  if (value === null) {
    throw new Error('useTheme must be used inside a ThemeProvider.');
  }

  return value;
}
