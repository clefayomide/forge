// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself: every
// value the props accept has a rule, and each rule uses a token.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { TEXT_SIZES } from '../constants.ts';

const css = readFileSync(join(import.meta.dirname, '../text.css'), 'utf8');

const block = (selector: string) =>
  new RegExp(`${selector.replace(/[.[\]()]/g, '\\$&')}\\s*\\{([^}]*)\\}`)
    .exec(css)?.[1]
    ?.replace(/\/\*[^]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .trim();

describe('text styles', () => {
  it('sets body copy at size md in the foreground colour, inheriting the font', () => {
    expect(block('.forge-text')).toContain('font-family: inherit;');
    expect(block('.forge-text')).toContain(
      'font-size: var(--forge-text-base);',
    );
    expect(block('.forge-text')).toContain('color: var(--forge-foreground);');
  });

  it.each(TEXT_SIZES.filter((size) => size !== 'md'))(
    'sets the %s font size from its token',
    (size) => {
      expect(block(`.forge-text[data-size='${size}']`)).toBe(
        `font-size: var(--forge-text-${size});`,
      );
    },
  );

  it('sets the muted tone from its token', () => {
    expect(block(".forge-text[data-tone='muted']")).toBe(
      'color: var(--forge-muted-foreground);',
    );
  });

  it('sets tabular numbers', () => {
    expect(block('.forge-text[data-tabular]')).toBe(
      'font-variant-numeric: tabular-nums;',
    );
  });

  it('sets the monospace font from its token', () => {
    expect(block('.forge-text[data-mono]')).toBe(
      'font-family: var(--forge-font-mono);',
    );
  });
});
