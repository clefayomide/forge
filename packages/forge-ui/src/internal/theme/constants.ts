/** Every theme a user can choose. `system` follows the operating system. */
export const THEMES = ['light', 'dark', 'system'] as const;

/** The key the chosen theme is stored under in `localStorage`. */
export const DEFAULT_STORAGE_KEY = 'forge-theme';

/** The theme used until the user chooses one. */
export const DEFAULT_THEME = 'system';

/** The class on `<html>` that switches every colour token to dark mode. */
export const DARK_CLASS = 'dark';

/** Matches when the operating system is set to dark mode. */
export const DARK_QUERY = '(prefers-color-scheme: dark)';
