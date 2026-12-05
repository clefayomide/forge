import {
  DARK_CLASS,
  DARK_QUERY,
  resolveThemeConfig,
  THEMES,
} from '../internal/theme/index.ts';
import type { ThemeConfig } from '../internal/theme/index.ts';

// The script that runs in <head> before the page paints. It is written as a
// string, not a function serialised with `toString()`, because bundlers and
// coverage tools can rewrite a function's body (helpers such as esbuild's
// `__name`) and the copy would then fail in the page. It is plain ES5 and
// wraps every browser API that can throw: it must never break the page.
const APPLY_THEME = `
(function (key, fallback, themes, darkClass, query) {
  var theme = fallback;
  try {
    var storage = window.localStorage;
    var stored = storage ? storage.getItem(key) : null;
    if (stored !== null && themes.indexOf(stored) !== -1) theme = stored;
  } catch (error) {}
  var dark = theme === 'dark';
  if (theme === 'system') {
    try {
      dark = window.matchMedia(query).matches;
    } catch (error) {
      dark = false;
    }
  }
  document.documentElement.classList.toggle(darkClass, dark);
})`.replace(/\s*\n\s*/g, '');

/**
 * Serialises the arguments as JSON, with `<` escaped so no value (such as a
 * storage key containing `</script>`) can close the script tag early.
 */
function serialise(values: readonly unknown[]): string {
  return JSON.stringify(values).slice(1, -1).replace(/</g, '\\u003c');
}

/**
 * The inline script that applies the saved theme before the page paints, so
 * server-rendered pages never flash the wrong theme. Render it first in
 * `<head>`, with the same config as `ThemeProvider`:
 *
 * ```tsx
 * <script dangerouslySetInnerHTML={{ __html: getThemeScript(themeConfig) }} />
 * ```
 *
 * Add `suppressHydrationWarning` to `<html>`, because the script changes its
 * class before React hydrates. Pass your CSP nonce to the `<script>` if you
 * use one. Safe to call on the server: it needs no browser API and no React.
 */
export function getThemeScript(config: ThemeConfig = {}): string {
  const { storageKey, defaultTheme } = resolveThemeConfig(config);

  return `${APPLY_THEME}(${serialise([storageKey, defaultTheme, THEMES, DARK_CLASS, DARK_QUERY])});`;
}
