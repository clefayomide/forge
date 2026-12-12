// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { INPUT_SIZES } from '../../input/constants.ts';

const css = readFileSync(
  join(import.meta.dirname, '../upload-dropzone.css'),
  'utf8',
);
const flat = css.replace(/\s+/g, ' ');

describe('upload dropzone styles', () => {
  it.each(INPUT_SIZES.filter((size) => size !== 'md'))(
    'takes the %s padding from its token',
    (size) => {
      expect(flat).toContain(
        `.forge-upload-dropzone[data-size='${size}'] { --forge-upload-dropzone-padding: var(--forge-upload-dropzone-padding-${size}); }`,
      );
    },
  );

  it('draws a dashed border in the input border colour', () => {
    expect(flat).toContain('border: 1px dashed var(--forge-input);');
  });

  it('highlights the area when pressed and while files are dragged over it', () => {
    expect(flat).toContain(
      '&:active, &[data-dragging] { border-color: var(--forge-ring);',
    );
  });

  it('highlights the area on hover, only where the device can hover', () => {
    expect(flat).toContain(
      '@media (hover: hover) { .forge-upload-dropzone-area:hover { border-color: var(--forge-ring);',
    );
  });
});
