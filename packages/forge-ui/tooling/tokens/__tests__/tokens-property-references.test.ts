// @vitest-environment node
import { definedProperties, usedProperties } from '../index.js';

describe('token property references', () => {
  it('reports a misspelt token as undefined', () => {
    const defined = definedProperties(':root { --forge-primary: red; }');
    const used = usedProperties('.a { color: var(--forge-primry); }');

    expect([...used].filter((n) => !defined.has(n))).toEqual([
      '--forge-primry',
    ]);
  });
});
