// @vitest-environment node
import { sheet } from './tokens.mock.ts';

const spacing = [...sheet.root].filter(([name]) =>
  name.startsWith('--forge-space-'),
);

describe('tokens.css spacing scale', () => {
  it('has steps 1 to 8, in order', () => {
    expect(spacing.map(([name]) => name)).toEqual(
      [1, 2, 3, 4, 5, 6, 7, 8].map((step) => `--forge-space-${step}`),
    );
  });

  it('makes each step a multiple of 0.25rem (4px)', () => {
    expect(spacing.map(([, value]) => value)).toEqual(
      spacing.map(([name]) => `${Number(name.split('-').pop()) * 0.25}rem`),
    );
  });

  it('is the same in light and dark mode', () => {
    expect(spacing.filter(([name]) => sheet.dark.has(name))).toEqual([]);
  });
});
