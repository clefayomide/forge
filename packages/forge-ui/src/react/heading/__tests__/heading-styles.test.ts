// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself: every
// size has a rule, and each takes its font size, line height and letter
// spacing from tokens.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { HEADING_SIZES } from '../constants.ts';

const css = readFileSync(join(import.meta.dirname, '../heading.css'), 'utf8');

const block = (selector: string) =>
  new RegExp(`${selector.replace(/[.[\]()]/g, '\\$&')}\\s*\\{([^}]*)\\}`)
    .exec(css)?.[1]
    ?.replace(/\/\*[^]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .trim();

// The type scale step each heading size uses.
const FONT_SIZES = {
  sm: 'lg',
  md: 'xl',
  lg: '2xl',
  xl: '3xl',
  '2xl': '4xl',
} as const;

describe('heading styles', () => {
  it('sets the heading weight, line height and letter spacing from tokens', () => {
    expect(block('.forge-heading')).toContain(
      'font-weight: var(--forge-font-weight-heading);',
    );
    expect(block('.forge-heading')).toContain(
      'line-height: var(--forge-leading-heading);',
    );
    expect(block('.forge-heading')).toContain(
      'letter-spacing: var(--forge-tracking-heading);',
    );
  });

  it.each(HEADING_SIZES)(
    'sets the %s font size, line height and letter spacing from their tokens',
    (size) => {
      expect(block(`.forge-heading[data-size='${size}']`)).toBe(
        `font-size: var(--forge-text-${FONT_SIZES[size]}); line-height: var(--forge-leading-heading-${size}); letter-spacing: var(--forge-tracking-heading-${size});`,
      );
    },
  );
});
