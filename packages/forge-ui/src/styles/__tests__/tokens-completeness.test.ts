// @vitest-environment node
import { rawColorsInValue } from '../../../tooling/raw-colors/index.ts';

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
});
