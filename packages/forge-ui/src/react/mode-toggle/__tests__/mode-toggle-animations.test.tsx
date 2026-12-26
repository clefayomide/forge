import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { animationRules } from '../../../../tooling/motion/index.ts';
import {
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { MODE_TOGGLE_ANIMATIONS } from '../constants.ts';
import { group, renderModeToggle } from './mode-toggle.mock.tsx';

// Read from disk: Vitest runs with `css: false`, so CSS imports are empty.
const css = readFileSync(
  join(import.meta.dirname, '../mode-toggle.css'),
  'utf8',
);
const animated = MODE_TOGGLE_ANIMATIONS.filter((a) => a !== 'none');

afterEach(resetThemeEnvironment);

describe('mode toggle animations', () => {
  it.each(animated)('renders data-animation="%s"', (animation) => {
    mockSystemTheme(false);
    renderModeToggle({ animation });

    expect(group().dataset['animation']).toBe(animation);
  });

  it('renders no data-animation for none', () => {
    mockSystemTheme(false);
    renderModeToggle({ animation: 'none' });

    expect(group().hasAttribute('data-animation')).toBe(false);
  });

  it('marks only the theme the user just chose, so spin skips page load', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    renderModeToggle({ animation: 'spin' });
    const chosen = () =>
      screen
        .getAllByRole('button')
        .filter((button) => button.hasAttribute('data-chosen'))
        .map((button) => button.getAttribute('aria-label'));

    expect(chosen()).toEqual([]);

    await user.click(screen.getByRole('button', { name: 'Dark' }));
    expect(chosen()).toEqual(['Dark']);

    await user.click(screen.getByRole('button', { name: 'Light' }));
    expect(chosen()).toEqual(['Light']);
  });

  it('styles spin and slide on the group, each with a reduced-motion rule', () => {
    const rules = animationRules(css);

    expect(rules.motion).toEqual(['slide', 'spin']);
    expect(rules.reducedMotion).toEqual(['slide', 'spin']);
  });

  it('styles circle-reveal on the page view transition, as a fade under reduced motion', () => {
    const [outside = '', reduced = ''] = css.split(
      '@media (prefers-reduced-motion: reduce)',
    );

    expect(outside).toMatch(
      /:root\[data-forge-mode-reveal='circle-reveal'\]::view-transition-new\(root\) \{\s*animation: forge-mode-toggle-reveal /,
    );
    expect(reduced).toMatch(
      /:root\[data-forge-mode-reveal='circle-reveal'\]::view-transition-new\(root\) \{\s*animation: forge-fade-in /,
    );
  });

  it('styles fade as the shared opacity fade on the page view transition', () => {
    const [outside = ''] = css.split('@media (prefers-reduced-motion: reduce)');

    expect(outside).toMatch(
      /:root\[data-forge-mode-reveal='fade'\]::view-transition-new\(root\) \{\s*animation: forge-fade-in var\(--forge-duration-base\)/,
    );
  });

  it('stops motion with the same selectors that start it, so the reduced rules win', () => {
    // A media query adds no specificity: a shorter selector would lose.
    const selectors = (text: string) =>
      [...text.matchAll(/([^{};/]+)\{[^{}]*animation:/g)].map(([, selector]) =>
        (selector ?? '').replace(/\s+/g, ' ').trim(),
      );
    const [outside = '', reduced = ''] = css.split(
      '@media (prefers-reduced-motion: reduce)',
    );

    expect(selectors(reduced).length).toBeGreaterThan(0);
    for (const selector of selectors(reduced)) {
      expect(selectors(outside)).toContain(selector);
    }
  });
});
