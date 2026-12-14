import { join } from 'node:path';

import { createApiSource } from '../index.ts';

const fixture = join(import.meta.dirname, 'fixture');

const source = createApiSource({
  tsconfigPath: join(fixture, 'tsconfig.json'),
  entry: join(fixture, 'src/index.ts'),
});

describe('API reference rendering', () => {
  it('lists runtime exports only, not types', () => {
    expect(source.exportNames).toEqual([
      'Badge',
      'Card',
      'Panel',
      'useCounter',
    ]);
  });

  it('renders a props table for a component', () => {
    const md = source.render(['Badge']);

    expect(md).toContain('### `Badge`');
    expect(md).toContain('A short status label.');
    expect(md).toContain(
      '| `variant` | `"solid" \\| "outline"` | `solid` | Visual style. |',
    );
    expect(md).toContain(
      '| `label` (required) | `string` |  | Text shown in the badge. |',
    );
    // A union from an `as const` tuple follows the tuple; other number unions are sorted.
    expect(md).toContain(
      '| `size` | `"xs" \\| "sm" \\| "md"` |  | Size, in the order BADGE_SIZES lists it. |',
    );
    expect(md).toContain(
      '| `level` | `1 \\| 2 \\| 3` |  | Emphasis, written out of order. |',
    );
    // Pipes in descriptions are escaped so the table keeps its columns.
    expect(md).toContain('Extra class names \\| merged with the badge class.');
  });

  it('sorts props by name so output is stable', () => {
    const md = source.render(['Badge']);
    const order = [
      '`className`',
      '`density`',
      '`label`',
      '`level`',
      '`size`',
      '`variant`',
    ].map((p) => md.indexOf(p));

    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it('renders a signature for hooks', () => {
    expect(source.render(['useCounter'])).toContain(
      'useCounter: (start: number) => { count: number; increment(): void; }',
    );
  });

  it('resolves compound parts through their namespace', () => {
    const md = source.render(['Panel.Root']);

    expect(md).toContain('### `Panel.Root`');
    expect(md).toContain(
      "| `open` | `boolean` |  | Shows the panel's content. |",
    );
  });

  it('documents each namespace part from its own file when parts share a name', () => {
    const md = source.render(['Card.Root']);

    expect(md).toContain('### `Card.Root`');
    expect(md).toContain(
      '| `bordered` | `boolean` |  | Draws a border around the card. |',
    );
    expect(md).not.toContain('`open`');
  });

  it('fails on a name the entry does not export', () => {
    expect(() => source.render(['Missing'])).toThrow(/Missing is not exported/);
    expect(() => source.render(['Panel.Missing'])).toThrow(/not exported/);
  });
});
