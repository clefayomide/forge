// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const css = readFileSync(join(import.meta.dirname, '../field.css'), 'utf8');
const flat = css.replace(/\s+/g, ' ');

describe('field styles', () => {
  it('stacks the parts in a column with the field gap', () => {
    expect(flat).toContain(
      '.forge-field { box-sizing: border-box; display: flex; flex-direction: column; gap: var(--forge-field-gap); min-inline-size: 0; }',
    );
  });

  it('lays an item out as a row', () => {
    expect(flat).toContain(
      '.forge-field-item { display: flex; align-items: center; gap: var(--forge-field-item-gap); }',
    );
  });

  it('colours the error destructive', () => {
    expect(flat).toContain(
      '.forge-text.forge-field-error { color: var(--forge-destructive); }',
    );
  });

  it('dims the description when the field is disabled', () => {
    expect(flat).toContain(
      '.forge-field-description[data-disabled] { opacity: var(--forge-opacity-disabled); }',
    );
  });
});
