// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself: sizes
// match Button's heights, and the invalid, focus and disabled states have
// rules built from tokens.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { INPUT_SIZES } from '../constants.ts';

const css = readFileSync(join(import.meta.dirname, '../input.css'), 'utf8');
const buttonCss = readFileSync(
  join(import.meta.dirname, '../../button/button.css'),
  'utf8',
);

const token = (source: string, name: string) =>
  new RegExp(`${name}:\\s*([^;]+);`).exec(source)?.[1];

describe('input styles', () => {
  it.each(INPUT_SIZES)('is as tall as a Button at size %s', (size) => {
    expect(token(css, `--forge-input-height-${size}`)).toBe(
      token(buttonCss, `--forge-button-height-${size}`),
    );
  });

  it.each(['sm', 'lg'])(
    'sets the %s height through the size variable',
    (size) => {
      expect(css).toMatch(
        new RegExp(
          `\\.forge-input\\[data-size='${size}'\\] \\{\\s*--forge-input-height: var\\(--forge-input-height-${size}\\);`,
        ),
      );
    },
  );

  it("centres a file picker's text with a line as tall as the inside of the box", () => {
    expect(css).toContain('block-size: var(--forge-input-height);');
    expect(css).toMatch(
      /&\[type='file'\] \{\s*line-height: calc\(var\(--forge-input-height\) - 2px\);/,
    );
  });

  it('includes the border in its height', () => {
    // A content-box input would be 2px taller than a Button.
    expect(css).toMatch(/\.forge-input \{[^}]*box-sizing: border-box;/);
  });

  it('uses the input border and turns it destructive when invalid', () => {
    expect(css).toContain('border: 1px solid var(--forge-input);');
    expect(css).toMatch(
      /&:is\(\[data-invalid\], \[aria-invalid='true'\]\) \{\s*--forge-input-focus: var\(--forge-destructive\);\s*border-color: var\(--forge-destructive\);/,
    );
  });

  it('draws the focus ring from the ring tokens', () => {
    expect(css).toMatch(
      /&:focus-visible \{\s*border-color: var\(--forge-input-focus\);\s*outline: var\(--forge-ring-width\) solid var\(--forge-input-focus\);\s*outline-offset: var\(--forge-ring-offset\);/,
    );
  });

  it('dims a disabled input, including one in a native disabled fieldset', () => {
    // Base UI's data-disabled doesn't see `<fieldset disabled>`; :disabled does.
    expect(css).toMatch(
      /&:is\(\[data-disabled\], :disabled\) \{\s*cursor: not-allowed;\s*opacity: var\(--forge-opacity-disabled\);/,
    );
  });

  it('shows the placeholder in the muted colour at full opacity', () => {
    expect(css).toMatch(
      /&::placeholder \{\s*color: var\(--forge-muted-foreground\);\s*opacity: 1;/,
    );
  });
});
