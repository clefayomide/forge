// The `fade` and `circle-reveal` animations: the theme changes inside a view
// transition, and CSS fades the new theme in or grows it in a circle from the
// button that chose it (a fade under reduced motion). Where view transitions
// are missing, the theme switches at once.
import { setDarkClass } from '../../internal/dark-class/index.ts';
import { getSystemTheme } from '../../internal/system-theme/index.ts';
import type { Theme } from '../../internal/theme/index.ts';

import type { ModeToggleAnimation } from './types.ts';

/**
 * Set on `<html>` while a reveal runs, to the animation's name, so its CSS
 * applies to no other view transition.
 */
export const REVEAL_ATTRIBUTE = 'data-forge-mode-reveal';

const REVEAL_PROPERTIES = ['x', 'y', 'radius'].map(
  (name) => `--forge-mode-toggle-reveal-${name}`,
);

// Only the latest reveal cleans up, so a quick second click keeps its styles.
let latest = 0;

/** The centre of the button the event came from, or of the viewport. */
function origin(event: Event | undefined): { x: number; y: number } {
  const target = event?.target;
  const button = target instanceof Element ? target.closest('button') : null;

  if (button === null) {
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  }

  const rect = button.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function cleanUp(root: HTMLElement): void {
  root.removeAttribute(REVEAL_ATTRIBUTE);
  for (const property of REVEAL_PROPERTIES) root.style.removeProperty(property);
}

/**
 * Calls `apply` (which sets the theme) inside a view transition that fades the
 * new theme in, or reveals it from the button `event` came from. The `dark`
 * class is set in the same update, with transitions off, so the new snapshot
 * already shows the whole page in the new theme.
 */
export function revealTheme(
  animation: Extract<ModeToggleAnimation, 'fade' | 'circle-reveal'>,
  theme: Theme,
  event: Event | undefined,
  apply: () => void,
): void {
  if (typeof document.startViewTransition !== 'function') {
    apply();
    return;
  }

  const root = document.documentElement;
  const dark = (theme === 'system' ? getSystemTheme() : theme) === 'dark';
  const id = ++latest;

  if (animation === 'circle-reveal') {
    const { x, y } = origin(event);
    // Far enough to cover the corner furthest from the button.
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    root.style.setProperty('--forge-mode-toggle-reveal-x', `${x}px`);
    root.style.setProperty('--forge-mode-toggle-reveal-y', `${y}px`);
    root.style.setProperty('--forge-mode-toggle-reveal-radius', `${radius}px`);
  }
  root.setAttribute(REVEAL_ATTRIBUTE, animation);

  try {
    const transition = document.startViewTransition(() => {
      setDarkClass(dark, true);
      apply();
    });

    void transition.finished.finally(() => {
      if (id === latest) cleanUp(root);
    });
  } catch {
    cleanUp(root);
    apply();
  }
}
