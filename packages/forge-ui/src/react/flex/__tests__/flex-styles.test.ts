// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself: every
// value the props accept has a rule, and gaps come from the spacing scale.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  SPACE_SIZE_STEPS,
  SPACE_SIZES,
} from '../../../internal/spacing/index.ts';

import { FLEX_ALIGNS, FLEX_DIRECTIONS, FLEX_JUSTIFIES } from '../constants.ts';

const css = readFileSync(join(import.meta.dirname, '../flex.css'), 'utf8');

const rule = (attribute: string, value: string | number) =>
  new RegExp(`\\.forge-flex\\[data-${attribute}='${value}'\\]\\s*\\{([^}]*)\\}`)
    .exec(css)?.[1]
    ?.trim();

describe('flex styles', () => {
  it.each(SPACE_SIZES.filter((size) => size !== 'none'))(
    'maps gap "%s" to its --forge-space-* token',
    (size) => {
      expect(rule('gap', size)).toBe(
        `gap: var(--forge-space-${SPACE_SIZE_STEPS[size]});`,
      );
    },
  );

  it.each(FLEX_ALIGNS.filter((align) => align !== 'stretch'))(
    'styles align="%s"',
    (align) => {
      expect(rule('align', align)).toMatch(/^align-items: /);
    },
  );

  it.each(FLEX_JUSTIFIES.filter((justify) => justify !== 'start'))(
    'styles justify="%s"',
    (justify) => {
      expect(rule('justify', justify)).toMatch(/^justify-content: /);
    },
  );

  it('removes list bullets, indent and margins when rendered as a list', () => {
    expect(css).toMatch(
      /\.forge-flex:is\(ul, ol\)\s*\{\s*margin: 0;\s*padding: 0;\s*list-style: none;\s*\}/,
    );
  });

  it.each(FLEX_DIRECTIONS.filter((direction) => direction !== 'row'))(
    'styles direction="%s"',
    (direction) => {
      expect(rule('direction', direction)).toBe(
        `flex-direction: ${direction};`,
      );
    },
  );
});
