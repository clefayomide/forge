// @vitest-environment node
import { withoutMedia } from '../../../tooling/media/index.ts';
import { rawColorsInValue } from '../../../tooling/raw-colors/index.ts';
import { stripComments } from '../../../tooling/tokens/index.ts';

import { css, sheet } from './tokens.mock.ts';

describe('tokens.css completeness', () => {
  it('declares tokens in both blocks', () => {
    expect(sheet.root.size).toBeGreaterThan(0);
    expect(sheet.dark.size).toBeGreaterThan(0);
  });

  it('prefixes every custom property with --forge-', () => {
    expect(css.match(/--(?!forge-)[a-z][\w-]*\s*:/g) ?? []).toEqual([]);
  });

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

  it('only raises tokens that exist in :root under prefers-contrast: more', () => {
    const { root, dark } = sheet.contrastMore;
    const orphans = [...root.keys(), ...dark.keys()].filter(
      (k) => !sheet.root.has(k),
    );

    expect(root.size).toBeGreaterThan(0);
    expect(orphans).toEqual([]);
  });

  it('gives every raw colour raised under prefers-contrast: more a dark value too', () => {
    const { root, dark } = sheet.contrastMore;
    const missing = [...root]
      .filter(([, value]) => rawColorsInValue(value).length > 0)
      .map(([name]) => name)
      .filter((name) => !dark.has(name));

    expect(missing).toEqual([]);
  });

  // `.dark` can sit on any element. There, the base `.dark` value is set on
  // the element itself and beats anything inherited from `:root`, so an
  // override of a token `.dark` sets must be repeated in the block's `.dark`.
  it('repeats in .dark every override of a token .dark sets', () => {
    const { root, dark } = sheet.contrastMore;
    const missing = [...root.keys()].filter(
      (name) => sheet.dark.has(name) && !dark.has(name),
    );

    expect(missing).toEqual([]);
  });

  // Same specificity throughout, so source order decides: the overrides
  // follow every base `:root` and `.dark`, and inside them `.dark` follows
  // `:root`.
  it('orders the prefers-contrast: more block after the base blocks', () => {
    const query = /@media\s*\(\s*prefers-contrast:\s*more\s*\)/;
    const text = stripComments(css);
    const block = text.search(query);
    const base = withoutMedia(text, 'prefers-contrast: more');
    const inner = text.slice(block);

    expect(block).toBeGreaterThan(0);
    expect(base.slice(block)).not.toMatch(/(?:^|[\s}])(?::root|\.dark)\s*\{/);
    expect(inner.indexOf('.dark {')).toBeGreaterThan(inner.indexOf(':root {'));
  });
});
