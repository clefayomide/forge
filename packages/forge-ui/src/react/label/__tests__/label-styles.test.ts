// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself: the
// label's type comes from tokens, it stays inline text, and disabled has a
// rule.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const css = readFileSync(join(import.meta.dirname, '../label.css'), 'utf8');

const block = (selector: string) =>
  new RegExp(`${selector.replace(/[.[\]()]/g, '\\$&')}\\s*\\{([^}]*)\\}`)
    .exec(css)?.[1]
    ?.replace(/\/\*[^]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .trim();

describe('label styles', () => {
  it('sets the label in the foreground colour at the base size and its weight', () => {
    const label = block('.forge-label');

    expect(label).toContain('color: var(--forge-foreground);');
    expect(label).toContain('font-size: var(--forge-text-base);');
    expect(label).toContain('font-weight: var(--forge-label-font-weight);');
  });

  it('stays inline text, so mixed content flows as one sentence', () => {
    // Flex or grid would turn each text run and link into its own column.
    expect(block('.forge-label')).not.toMatch(/display|gap/);
  });

  it('dims a disabled label with the shared disabled opacity', () => {
    expect(block('.forge-label[data-disabled]')).toBe(
      'cursor: not-allowed; opacity: var(--forge-opacity-disabled);',
    );
  });
});
