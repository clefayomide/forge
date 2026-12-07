// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const css = readFileSync(join(import.meta.dirname, '../textarea.css'), 'utf8');
const flat = css.replace(/\s+/g, ' ');

describe('textarea styles', () => {
  it("undoes Input's fixed height and resizes vertically by default", () => {
    expect(flat).toContain('block-size: auto;');
    expect(flat).toContain('resize: vertical;');
  });

  it("pads one line to exactly Input's height where the lh unit works", () => {
    expect(flat).toContain(
      '@supports (height: 1lh) { .forge-input.forge-textarea { padding-block: calc((var(--forge-input-height) - 2px - 1lh) / 2); } }',
    );
  });

  it('falls back to spacing-scale padding without the lh unit', () => {
    expect(flat).toContain(
      'block-size: auto; padding-block: var(--forge-space-2);',
    );
  });

  it('turns resizing off with resize="none"', () => {
    expect(flat).toContain(
      ".forge-input.forge-textarea[data-resize='none'] { resize: none; }",
    );
  });

  it('grows with the text from rows up to a max height with resize="auto"', () => {
    expect(flat).toContain(
      'min-block-size: calc( var(--forge-input-height) + (var(--forge-textarea-rows) - 1) * 1lh );',
    );
    expect(flat).toContain('max-block-size: var(--forge-textarea-max-height);');
    expect(flat).toContain('field-sizing: content;');
  });

  it('falls back to dragging where field-sizing is not supported', () => {
    expect(flat).toContain(
      "@supports not (field-sizing: content) { .forge-input.forge-textarea[data-resize='auto'] { min-block-size: 0; resize: vertical; } }",
    );
  });
});
