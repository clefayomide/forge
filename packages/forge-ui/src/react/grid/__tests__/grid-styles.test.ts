// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself: every
// value the props accept has a rule, and gaps come from the spacing scale.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  SPACE_SIZE_STEPS,
  SPACE_SIZES,
} from '../../../internal/spacing/index.ts';

import { GRID_ALIGNS, GRID_COLUMNS, GRID_JUSTIFIES } from '../constants.ts';

const css = readFileSync(join(import.meta.dirname, '../grid.css'), 'utf8');

const block = (selector: string) =>
  new RegExp(`${selector.replace(/[.[\]()]/g, '\\$&')}\\s*\\{([^}]*)\\}`)
    .exec(css)?.[1]
    ?.replace(/\/\*[^]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .trim();

const rule = (attribute: string, value: string | number) =>
  block(`.forge-grid[data-${attribute}='${value}']`);

describe('grid styles', () => {
  it('sets one equal column on every grid, so nested grids never inherit a count', () => {
    expect(block('.forge-grid')).toBe(
      '--forge-grid-columns: 1; display: grid; grid-template-columns: repeat(var(--forge-grid-columns), minmax(0, 1fr)); min-inline-size: 0;',
    );
  });

  it.each(
    GRID_COLUMNS.filter((columns) => columns !== 1 && columns !== 'auto'),
  )('sets %i equal columns', (columns) => {
    expect(rule('columns', columns)).toBe(`--forge-grid-columns: ${columns};`);
  });

  it('fits as many columns as the min column width allows for columns="auto"', () => {
    expect(rule('columns', 'auto')).toBe(
      'grid-template-columns: repeat( auto-fit, minmax(min(var(--forge-grid-min-column-width), 100%), 1fr) );',
    );
    expect(block(':root')).toBe('--forge-grid-min-column-width: 15rem;');
  });

  it.each(SPACE_SIZES.filter((size) => size !== 'none'))(
    'maps gap "%s" to its --forge-space-* token',
    (size) => {
      expect(rule('gap', size)).toBe(
        `gap: var(--forge-space-${SPACE_SIZE_STEPS[size]});`,
      );
    },
  );

  it.each(GRID_ALIGNS.filter((align) => align !== 'stretch'))(
    'styles align="%s"',
    (align) => {
      expect(rule('align', align)).toBe(`align-items: ${align};`);
    },
  );

  it.each(GRID_JUSTIFIES.filter((justify) => justify !== 'stretch'))(
    'styles justify="%s"',
    (justify) => {
      expect(rule('justify', justify)).toBe(`justify-items: ${justify};`);
    },
  );

  it('removes list bullets, indent and margins when rendered as a list', () => {
    expect(block('.forge-grid:is(ul, ol)')).toBe(
      'margin: 0; padding: 0; list-style: none;',
    );
  });
});
