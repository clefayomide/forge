// @vitest-environment node
import { worstContrast } from '../../../tooling/contrast/index.ts';
import { discoverPairs, resolveMode } from '../../../tooling/tokens/index.ts';

import { contrasts, manifest, modes, sheet } from './tokens.mock.ts';

// One case per pair, mode and contrast setting, so the file needs only one
// describe block. Under `prefers-contrast: more` every pair still has to
// pass, plus the stricter `contrastMore` pairs.
const cases = modes.flatMap((mode) =>
  contrasts.flatMap((contrast) => {
    const tokens = resolveMode(sheet, mode, contrast);
    const backdrop = tokens.get('--forge-background') ?? '';
    const pairs = [
      ...discoverPairs(tokens),
      ...manifest.pairs,
      ...(contrast === 'more' ? manifest.contrastMore : []),
    ];

    return pairs.map((pair) => ({
      ...pair,
      mode,
      contrast,
      tokens,
      backdrop,
    }));
  }),
);

describe('tokens.css contrast', () => {
  it.each(modes)(
    'finds the automatic --x / --x-foreground pairs in %s mode',
    (mode) => {
      const pairs = discoverPairs(resolveMode(sheet, mode));

      expect(pairs.length).toBeGreaterThanOrEqual(8);
    },
  );

  it.each(modes)(
    'raises muted text and hairlines under prefers-contrast: more in %s mode',
    (mode) => {
      const normal = resolveMode(sheet, mode);
      const more = resolveMode(sheet, mode, 'more');
      const ratio = (tokens: typeof normal, name: string) =>
        worstContrast(
          tokens.get(name) ?? '',
          tokens.get('--forge-background') ?? '',
          tokens.get('--forge-background') ?? '',
        );

      expect(ratio(more, '--forge-muted-foreground')).toBeGreaterThan(
        ratio(normal, '--forge-muted-foreground'),
      );
      expect(ratio(more, '--forge-border')).toBeGreaterThan(
        ratio(normal, '--forge-border'),
      );
    },
  );

  it.each(cases)(
    '$mode, contrast $contrast: $foreground on $background reaches $min:1',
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
