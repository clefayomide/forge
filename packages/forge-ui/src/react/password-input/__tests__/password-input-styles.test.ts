// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself: the
// button sits inside the input's end edge at every size, and the input
// leaves room for it.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { INPUT_SIZES } from '../../input/constants.ts';

const css = readFileSync(
  join(import.meta.dirname, '../password-input.css'),
  'utf8',
);
const flat = css.replace(/\s+/g, ' ');

describe('password input styles', () => {
  it.each(INPUT_SIZES.filter((size) => size !== 'md'))(
    'takes the %s height from the input token',
    (size) => {
      expect(flat).toContain(
        `.forge-password-input[data-size='${size}'] { --forge-password-input-height: var(--forge-input-height-${size}); }`,
      );
    },
  );

  it('leaves room at the end of the input for the button', () => {
    expect(flat).toContain(
      '.forge-password-input > .forge-input { padding-inline-end: var(--forge-password-input-height); }',
    );
  });

  it('places the button inside the end edge with three classes, so it wins over ButtonIcon sizes', () => {
    expect(flat).toContain(
      '.forge-password-input .forge-button.forge-password-input-toggle { position: absolute;',
    );
    expect(flat).toContain(
      'inset-inline-end: var(--forge-password-input-inset);',
    );
  });

  it('hides the reveal button Edge adds to password fields', () => {
    expect(flat).toContain(
      '.forge-password-input > .forge-input::-ms-reveal { display: none; }',
    );
  });
});
