// @vitest-environment node
import { worstContrast } from '../../../tooling/contrast/index.ts';
import { discoverPairs, resolveMode } from '../../../tooling/tokens/index.ts';

import { manifest, modes, sheet } from './tokens.mock.ts';

// One case per pair and mode, so the file needs only one describe block.
const cases = modes.flatMap((mode) => {
  const tokens = resolveMode(sheet, mode);
  const backdrop = tokens.get('--forge-background') ?? '';

  return [...discoverPairs(tokens), ...manifest.pairs].map((pair) => ({
    ...pair,
    mode,
    tokens,
    backdrop,
  }));
});

describe('tokens.css contrast', () => {
  it.each(modes)(
    'finds the automatic --x / --x-foreground pairs in %s mode',
    (mode) => {
      const pairs = discoverPairs(resolveMode(sheet, mode));

      expect(pairs.length).toBeGreaterThanOrEqual(8);
    },
  );

  it.each(cases)(
    '$mode: $foreground on $background reaches $min:1',
    ({ foreground, background, min, tokens, backdrop }) => {
      const fg = tokens.get(foreground);
      const bg = tokens.get(background);

      expect(fg, `${foreground} is not defined`).toBeDefined();
      expect(bg, `${background} is not defined`).toBeDefined();

      const ratio = worstContrast(fg ?? '', bg ?? '', backdrop);

      expect(
        ratio,
        `${foreground} on ${background} is ${ratio.toFixed(2)}:1`,
      ).toBeGreaterThanOrEqual(min);
    },
  );
});
