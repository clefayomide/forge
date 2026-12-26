// The slide's thumb is the group's ::before, placed by `data-value`, so the
// behaviour under test is the attribute; the CSS contract is read from disk
// (Vitest runs with `css: false`).
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { flatRules, mediaRules } from '../../../../tooling/media/index.ts';
import {
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';
import { stripComments } from '../../../../tooling/tokens/index.ts';

import { group, renderModeToggle } from './mode-toggle.mock.tsx';

const css = readFileSync(
  join(import.meta.dirname, '../mode-toggle.css'),
  'utf8',
);
const [outside = '', reduced = ''] = css.split(
  '@media (prefers-reduced-motion: reduce)',
);
const slideRules = mediaRules(css, 'forced-colors: none');
// Rules that set the slide's pressed button fill, wherever they are.
const pressedFills = () =>
  flatRules(css).filter(
    (r) =>
      r.selector.includes(
        "[data-animation='slide'] .forge-mode-toggle-item[data-pressed]",
      ) && /(?:^|;)\s*background-color\s*:/.test(r.declarations),
  );

afterEach(resetThemeEnvironment);

describe('mode toggle slide', () => {
  it('names the current theme on the group, following each choice', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    renderModeToggle({ animation: 'slide' }, { defaultTheme: 'light' });

    expect(group().dataset['animation']).toBe('slide');
    expect(group().dataset['value']).toBe('light');

    await user.click(screen.getByRole('button', { name: 'Dark' }));
    expect(group().dataset['value']).toBe('dark');

    await user.click(screen.getByRole('button', { name: 'System' }));
    expect(group().dataset['value']).toBe('system');
  });

  it('gives each theme its own thumb position', () => {
    expect(css).toMatch(
      /&\[data-value='system'\] \{\s*--forge-mode-toggle-index: 1;/,
    );
    expect(css).toMatch(
      /&\[data-value='dark'\] \{\s*--forge-mode-toggle-index: 2;/,
    );
  });

  // A transform would need :dir(), which the CSS build rewrites into a
  // :lang() list that misses a `dir` attribute.
  it('moves the thumb by its logical inset, so it follows the writing direction', () => {
    expect(outside).toMatch(
      /inset-inline-start: var\(--forge-mode-toggle-thumb-offset\)/,
    );
    expect(stripComments(css)).not.toMatch(/:dir\(/);
  });

  it('keeps sliding through the one-frame theme switch', () => {
    expect(outside).toMatch(
      /transition: inset var\(--forge-duration-base\) var\(--forge-ease-out\) !important;/,
    );
  });

  it("leaves forced colours to the pressed button's system highlight", () => {
    expect(slideRules.length).toBeGreaterThan(0);
    expect(
      mediaRules(css, 'forced-colors: active').some((r) =>
        r.selector.includes("[data-animation='slide']"),
      ),
    ).toBe(false);
  });

  it('hides the thumb under reduced motion and gives the fill back to the button', () => {
    expect(reduced).toMatch(
      /\.forge-mode-toggle\[data-animation='slide'\]::before \{\s*display: none;/,
    );
    expect(
      pressedFills().some(
        (r) =>
          r.declarations === 'background-color: var(--forge-accent);' &&
          r.media.includes(
            '(prefers-reduced-motion: reduce) and (forced-colors: none)',
          ),
      ),
    ).toBe(true);
  });

  // In forced colours the pressed button opts out of forcing and takes the
  // system highlight; a slide rule that sets its fill there would beat it.
  it('sets the pressed fill only where forced colours are off', () => {
    expect(pressedFills().length).toBeGreaterThanOrEqual(2);
    expect(
      pressedFills().filter(
        (r) => !r.media.some((m) => /forced-colors:\s*none/.test(m)),
      ),
    ).toEqual([]);
  });

  it('runs the thumb down a vertical toggle', () => {
    expect(outside).toMatch(
      /&\[data-orientation='vertical'\]::before \{\s*inset-block-start: var\(--forge-mode-toggle-thumb-offset\);/,
    );
  });

  it('dims the thumb with the buttons when the toggle is disabled', () => {
    mockSystemTheme(false);
    renderModeToggle({ animation: 'slide', disabled: true });

    expect(group().hasAttribute('data-disabled')).toBe(true);
    expect(outside).toMatch(
      /&\[data-disabled\]::before \{\s*opacity: var\(--forge-opacity-disabled\);/,
    );
  });
});
