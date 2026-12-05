// Theme settings shared by ThemeProvider (src/react/theme-provider) and the
// inline script (src/theme-script), so the two can't drift apart. No React.
import { DEFAULT_STORAGE_KEY, DEFAULT_THEME, THEMES } from './constants.ts';
import type { ResolvedThemeConfig, Theme, ThemeConfig } from './types.ts';

export {
  DARK_CLASS,
  DARK_QUERY,
  DEFAULT_STORAGE_KEY,
  DEFAULT_THEME,
  THEMES,
} from './constants.ts';
export type {
  ResolvedTheme,
  ResolvedThemeConfig,
  Theme,
  ThemeConfig,
} from './types.ts';

/** `value` when it is a known theme, otherwise `undefined` (a stored `"blue"`, `null`). */
export function parseTheme(value: unknown): Theme | undefined {
  return THEMES.find((theme) => theme === value);
}

/**
 * Applies the defaults. Throws on an empty `storageKey` or an unknown
 * `defaultTheme`, which are mistakes in the app's code, not in the user's data.
 */
export function resolveThemeConfig(config: ThemeConfig): ResolvedThemeConfig {
  const { storageKey = DEFAULT_STORAGE_KEY, defaultTheme = DEFAULT_THEME } =
    config;

  if (typeof storageKey !== 'string' || storageKey === '') {
    throw new TypeError(
      'Forge theme: `storageKey` must be a non-empty string.',
    );
  }

  const theme = parseTheme(defaultTheme);

  if (theme === undefined) {
    throw new TypeError(
      `Forge theme: \`defaultTheme\` must be one of ${THEMES.join(', ')}; got ${String(defaultTheme)}.`,
    );
  }

  return { storageKey, defaultTheme: theme };
}
