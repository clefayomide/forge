// @vitest-environment node
import { rawColorsInCss, rawColorsInScript } from '../index.ts';

describe('raw colour detection', () => {
  it('flags raw colours in CSS declarations', () => {
    expect(
      rawColorsInCss(
        '.a { color: #fff; background: rgb(0 0 0); border-color: red; --x: oklch(1 0 0); }',
      ),
    ).toEqual(['#fff', 'rgb(', 'red', 'oklch(']);
  });

  it('allows tokens and colour keywords', () => {
    expect(
      rawColorsInCss(
        '/* #fff red */ .a:hover { color: var(--forge-foreground); fill: currentColor; background: transparent; }',
      ),
    ).toEqual([]);
  });

  it('flags raw colours inside script string literals only', () => {
    expect(
      rawColorsInScript(
        "const s = { color: '#ff0000' }; class A { #add = 1 }; const c = `hsl(0 0% 0%)`;",
      ),
    ).toEqual(['#ff0000', 'hsl(']);
  });
});
