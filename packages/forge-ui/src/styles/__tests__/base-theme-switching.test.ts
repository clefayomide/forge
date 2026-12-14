// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself: while
// the theme-switching attribute is on <html>, no element (or pseudo-element)
// may transition, so the whole page changes theme in the same frame.
import { readFileSync } from 'node:fs';

import { stripComments } from '../../../tooling/tokens/index.ts';
import { THEME_SWITCHING_ATTRIBUTE } from '../../internal/dark-class/index.ts';

const css = stripComments(
  readFileSync(new URL('../base.css', import.meta.url), 'utf8'),
).replace(/\s+/g, ' ');

describe('base theme switching', () => {
  it('turns every transition off under the switching attribute, over the app’s own rules', () => {
    const attribute = `[${THEME_SWITCHING_ATTRIBUTE}]`;

    expect(css).toContain(
      `${attribute}, ${attribute} *, ${attribute} *::before, ${attribute} *::after { transition: none !important; }`,
    );
  });
});
