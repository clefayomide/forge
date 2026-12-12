// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { INPUT_SIZES } from '../../input/constants.ts';

const css = readFileSync(
  join(import.meta.dirname, '../upload-gallery.css'),
  'utf8',
);
const flat = css.replace(/\s+/g, ' ');

describe('upload gallery styles', () => {
  it.each(INPUT_SIZES.filter((size) => size !== 'md'))(
    'takes the %s tile size from its token',
    (size) => {
      expect(flat).toContain(
        `.forge-upload-gallery[data-size='${size}'] { --forge-upload-gallery-tile-size: var(--forge-upload-gallery-tile-size-${size}); }`,
      );
    },
  );

  it('crops thumbnails to square tiles', () => {
    expect(flat).toContain('object-fit: cover;');
  });

  it('highlights the add tile while files are dragged over the gallery', () => {
    expect(flat).toContain(
      '.forge-upload-gallery[data-dragging] .forge-upload-gallery-add { border-color: var(--forge-ring);',
    );
  });
});
