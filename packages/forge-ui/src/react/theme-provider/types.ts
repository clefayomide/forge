import type { ReactNode } from 'react';

import type {
  ResolvedTheme,
  Theme,
  ThemeConfig,
} from '../../internal/theme/index.ts';

export type { ResolvedTheme, Theme, ThemeConfig };

export interface ThemeProviderProps extends ThemeConfig {
  /** The app. ThemeProvider renders no element of its own. */
  children?: ReactNode;
  /**
   * Turns CSS transitions off for the moment the theme changes, so every
   * colour on the page switches in the same frame. Set it to `false` to let
   * elements with colour transitions ease into the new theme.
   * @default true
   */
  disableTransitionOnChange?: boolean | undefined;
}

export interface UseThemeResult {
  /**
   * The theme the user chose. `undefined` during server rendering and
   * hydration, when the browser's saved theme isn't known yet.
   */
  theme: Theme | undefined;
  /**
   * The theme shown: `system` resolved to `light` or `dark`. `undefined`
   * during server rendering and hydration.
   */
  resolvedTheme: ResolvedTheme | undefined;
  /** Chooses a theme and saves it; when storage is unavailable it lasts for the session. */
  setTheme: (theme: Theme) => void;
  /** Every theme that can be chosen, in display order. */
  themes: readonly Theme[];
}

/** The theme choice behind `useSyncExternalStore`: storage, other tabs, and this tab's choices. */
export interface ThemeStore {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => Theme;
  setTheme: (theme: Theme) => void;
}
