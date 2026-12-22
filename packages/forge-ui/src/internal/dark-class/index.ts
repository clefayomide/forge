// Sets the `dark` class on <html>, the one switch behind every colour token.
// Shared by ThemeProvider and ModeToggle's view transitions.
import { DARK_CLASS } from '../theme/index.ts';

/**
 * Set on <html> for the moment the class changes. `styles/base.css` turns
 * every transition off under it, so the whole page changes theme in the same
 * frame instead of some colours easing in after the rest.
 */
export const THEME_SWITCHING_ATTRIBUTE = 'data-forge-theme-switching';

/**
 * Adds or removes the `dark` class. With `instant`, CSS transitions are off
 * while it changes: the styles are recalculated before the attribute is
 * removed, so no transition starts. Does nothing when the class is already
 * right.
 */
export function setDarkClass(dark: boolean, instant: boolean): void {
  const root = document.documentElement;
  if (root.classList.contains(DARK_CLASS) === dark) return;

  if (!instant) {
    root.classList.toggle(DARK_CLASS, dark);
    return;
  }

  root.setAttribute(THEME_SWITCHING_ATTRIBUTE, '');
  root.classList.toggle(DARK_CLASS, dark);
  // Reading a computed style makes the browser apply the change now, while
  // transitions are still off.
  void window.getComputedStyle(root).color;
  root.removeAttribute(THEME_SWITCHING_ATTRIBUTE);
}
