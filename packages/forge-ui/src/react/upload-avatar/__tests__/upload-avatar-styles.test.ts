// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { INPUT_SIZES } from '../../input/constants.ts';

const css = readFileSync(
  join(import.meta.dirname, '../upload-avatar.css'),
  'utf8',
);
const flat = css.replace(/\s+/g, ' ');

describe('upload avatar styles', () => {
  it.each(INPUT_SIZES.filter((size) => size !== 'md'))(
    'takes the %s preview size from its token',
    (size) => {
      expect(flat).toContain(
        `.forge-upload-avatar[data-size='${size}'] { --forge-upload-avatar-size: var(--forge-upload-avatar-size-${size}); }`,
      );
    },
  );

  it('is round by default and square with shape="square"', () => {
    expect(flat).toContain('border-radius: 50%;');
    expect(flat).toContain(
      ".forge-upload-avatar[data-shape='square'] .forge-upload-avatar-preview { border-radius: var(--forge-radius); }",
    );
  });

  it('fills the preview with the image, cropped', () => {
    expect(flat).toContain('object-fit: cover;');
  });
});
