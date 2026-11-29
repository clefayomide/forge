// @vitest-environment node
import { worstContrast } from '../../../tooling/contrast/index.js';
import { discoverPairs, resolveMode } from '../../../tooling/tokens/index.js';
import { manifest, modes, sheet } from './tokens.mock.js';

describe.each(modes)('tokens.css contrast in %s mode', (mode) => {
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
