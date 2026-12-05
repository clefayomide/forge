import { render, screen } from '@testing-library/react';
import type { RenderResult } from '@testing-library/react';
import type { ComponentProps } from 'react';

import { ThemeProvider } from '../../theme-provider/index.ts';
import type { ThemeProviderProps } from '../../theme-provider/index.ts';

import { ModeToggle } from '../mode-toggle.tsx';

/** Renders a ModeToggle inside a ThemeProvider. */
export function renderModeToggle(
  props: ComponentProps<typeof ModeToggle> = {},
  provider: Omit<ThemeProviderProps, 'children'> = {},
): RenderResult {
  return render(
    <ThemeProvider {...provider}>
      <ModeToggle {...props} />
    </ThemeProvider>,
  );
}

export const group = () => screen.getByRole('group');

/** The accessible names of the pressed buttons. */
export const pressed = () =>
  screen
    .getAllByRole('button')
    .filter((button) => button.getAttribute('aria-pressed') === 'true')
    .map((button) => button.getAttribute('aria-label'));

export const isDark = () => document.documentElement.classList.contains('dark');

export interface ViewTransitionControl {
  /** The `startViewTransition` mock. */
  start: ReturnType<typeof vi.fn<(update: () => void) => ViewTransition>>;
  /** Ends the running transition, as the browser does after the animation. */
  finish: () => Promise<void>;
}

/**
 * Adds `document.startViewTransition` (happy-dom has none). It runs the update
 * at once, like the browser does after capturing the old snapshot, and the
 * transition finishes when the test calls `finish()`.
 */
export function mockViewTransition(): ViewTransitionControl {
  const finishers: (() => void)[] = [];
  const start = vi.fn((update: () => void) => {
    update();
    const finished = new Promise<undefined>((resolve) => {
      finishers.push(() => resolve(undefined));
    });

    return { finished } as unknown as ViewTransition;
  });

  Object.defineProperty(document, 'startViewTransition', {
    configurable: true,
    writable: true,
    value: start,
  });

  return {
    start,
    finish: async () => {
      for (const finish of finishers.splice(0)) finish();
      await Promise.resolve();
      await Promise.resolve();
    },
  };
}

/** Removes the `startViewTransition` mock. */
export function removeViewTransition(): void {
  Reflect.deleteProperty(document, 'startViewTransition');
}

/** Makes `prefers-reduced-motion: reduce` match, keeping other queries as they are. */
export function preferReducedMotion(): void {
  const original = window.matchMedia.bind(window);

  vi.spyOn(window, 'matchMedia').mockImplementation((query) =>
    query === '(prefers-reduced-motion: reduce)'
      ? ({ matches: true, media: query } as MediaQueryList)
      : original(query),
  );
}
