// @vitest-environment node
import { readFileSync } from 'node:fs';
import { worstContrast } from '../../../tooling/contrast/index.js';
import { rawColorsInValue } from '../../../tooling/raw-colors/index.js';
import {
  discoverPairs,
  parseTokenSheet,
  resolveMode,
} from '../../../tooling/tokens/index.js';
import type { ContrastPair } from '../../../tooling/tokens/types.js';

const read = (file: string) =>
  readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

const css = read('tokens.css');
const sheet = parseTokenSheet(css);
const manifest = JSON.parse(read('contrast-pairs.json')) as {
  pairs: ContrastPair[];
};
const modes = ['light', 'dark'] as const;

describe('tokens.css', () => {
  it('declares tokens in both blocks', () => {
    expect(sheet.root.size).toBeGreaterThan(0);
    expect(sheet.dark.size).toBeGreaterThan(0);
  });

  it('prefixes every custom property with --forge-', () => {
    expect(css.match(/--(?!forge-)[a-z][\w-]*\s*:/g) ?? []).toEqual([]);
  });

  describe('completeness', () => {
    it('only redefines tokens that exist in :root', () => {
      const orphans = [...sheet.dark.keys()].filter((k) => !sheet.root.has(k));
      expect(orphans).toEqual([]);
    });

    it('redefines every colour-bearing token in .dark', () => {
      const missing = [...sheet.root]
        .filter(([, value]) => rawColorsInValue(value).length > 0)
        .map(([name]) => name)
        .filter((name) => !sheet.dark.has(name));
      expect(missing).toEqual([]);
    });
  });

  describe.each(modes)('contrast in %s mode', (mode) => {
    const tokens = resolveMode(sheet, mode);
    const background = tokens.get('--forge-background') ?? '';
    const pairs = [...discoverPairs(tokens), ...manifest.pairs];

    it('finds the automatic --x / --x-foreground pairs', () => {
      expect(discoverPairs(tokens).length).toBeGreaterThanOrEqual(8);
    });

    it.each(pairs)(
      '$foreground on $background reaches $min:1',
      ({ foreground, background: surface, min }) => {
        const fg = tokens.get(foreground);
        const bg = tokens.get(surface);
        expect(fg, `${foreground} is not defined`).toBeDefined();
        expect(bg, `${surface} is not defined`).toBeDefined();
        const ratio = worstContrast(fg ?? '', bg ?? '', background);
        expect(
          ratio,
          `${foreground} on ${surface} is ${ratio.toFixed(2)}:1`,
        ).toBeGreaterThanOrEqual(min);
      },
    );
  });
});
