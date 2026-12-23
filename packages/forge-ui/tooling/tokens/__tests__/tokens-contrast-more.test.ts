// @vitest-environment node
import { parseTokenSheet, resolveMode } from '../index.ts';

const css = `
@layer forge {
  :root { --forge-a: red; --forge-b: blue; --forge-edge: var(--forge-b); }
  .dark { --forge-a: green; --forge-b: navy; }
  @media (prefers-contrast: more) {
    :root { --forge-a: black; --forge-edge: var(--forge-a); }
    .dark { --forge-a: white; }
  }
  @media (min-width: 40rem) {
    :root { --forge-a: purple; }
  }
}`;

describe('token sheet under prefers-contrast: more', () => {
  const sheet = parseTokenSheet(css);

  it('keeps the overrides out of the base set and ignores other media', () => {
    expect(sheet.root.get('--forge-a')).toBe('red');
    expect(sheet.contrastMore.root.get('--forge-a')).toBe('black');
    expect(sheet.contrastMore.dark.get('--forge-a')).toBe('white');
  });

  it('layers the overrides over each mode', () => {
    expect(resolveMode(sheet, 'light').get('--forge-a')).toBe('red');
    expect(resolveMode(sheet, 'dark').get('--forge-a')).toBe('green');
    expect(resolveMode(sheet, 'light', 'more').get('--forge-a')).toBe('black');
    expect(resolveMode(sheet, 'dark', 'more').get('--forge-a')).toBe('white');
  });

  it('resolves an alias to the value in the same mode', () => {
    expect(resolveMode(sheet, 'dark').get('--forge-edge')).toBe('navy');
    expect(resolveMode(sheet, 'dark', 'more').get('--forge-edge')).toBe(
      'white',
    );
  });
});
