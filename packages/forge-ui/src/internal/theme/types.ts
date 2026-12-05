import type { THEMES } from './constants.ts';

/** A theme the user can choose: `light`, `dark`, or `system` to follow the operating system. */
export type Theme = (typeof THEMES)[number];

/** The theme actually shown: `system` resolved to `light` or `dark`. */
export type ResolvedTheme = Exclude<Theme, 'system'>;

/**
 * Settings shared by `ThemeProvider` and `getThemeScript`. Define them once
 * and pass the same object to both, so the script applies the theme React
 * will show.
 */
export interface ThemeConfig {
  /**
   * The `localStorage` key the chosen theme is stored under.
   * @default 'forge-theme'
   */
  storageKey?: string | undefined;
  /**
   * The theme used until the user chooses one.
   * @default 'system'
   */
  defaultTheme?: Theme | undefined;
}

/** A `ThemeConfig` with its defaults applied and checked. */
export interface ResolvedThemeConfig {
  readonly storageKey: string;
  readonly defaultTheme: Theme;
}
