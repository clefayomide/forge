// The operating system's light/dark setting, read through `matchMedia`. Used
// by ThemeProvider (to resolve `system`) and ModeToggle (to apply the new
// theme inside a view transition). Safe to import on the server: nothing
// touches `window` until a function is called.
import { DARK_QUERY } from '../theme/index.ts';
import type { ResolvedTheme } from '../theme/index.ts';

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
