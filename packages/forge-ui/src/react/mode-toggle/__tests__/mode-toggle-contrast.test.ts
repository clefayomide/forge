// @vitest-environment node
// The pressed button is told apart by colour, so it needs help when the user
// asks for more contrast and when forced colours replace the palette.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { mediaRules } from '../../../../tooling/media/index.ts';

// Read from disk: Vitest runs with `css: false`, so CSS imports are empty.
const css = readFileSync(
  join(import.meta.dirname, '../mode-toggle.css'),
  'utf8',
);
const pressed = (query: string) =>
  mediaRules(css, query)
    .filter((r) =>
      r.selector
        .split(',')
        .some((s) => s.trim() === '.forge-mode-toggle-item[data-pressed]'),
    )
    .map((r) => r.declarations)
    .join(' ');

describe('mode toggle contrast', () => {
  it('edges the pressed button under prefers-contrast: more', () => {
    expect(pressed('prefers-contrast: more')).toMatch(
      /box-shadow: inset 0 0 0 1px var\(--forge-border\)/,
    );
  });

  it('fills the pressed button with the system highlight in forced colours', () => {
    const rule = pressed('forced-colors: active');

    expect(rule).toMatch(/forced-color-adjust: none/);
    expect(rule).toMatch(/background-color: Highlight/);
    expect(rule).toMatch(/(?:^|; )color: HighlightText/);
  });

  // The :active rule (0,3,0) is more specific than [data-pressed] (0,2,0),
  // and the button has opted out, so without this its theme fill shows.
  it('keeps the highlight while the pressed button is held down in forced colours', () => {
    const selectors = mediaRules(css, 'forced-colors: active').flatMap((r) =>
      r.selector.split(',').map((s) => s.trim()),
    );

    expect(selectors).toContain(
      '.forge-mode-toggle-item[data-pressed]:active:not([data-disabled])',
    );
  });
});
