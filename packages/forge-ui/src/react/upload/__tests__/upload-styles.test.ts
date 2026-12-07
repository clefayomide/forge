// @vitest-environment node
// Tests run with `css: false`, so this checks the stylesheet itself.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { INPUT_SIZES } from '../../input/constants.ts';

const css = readFileSync(join(import.meta.dirname, '../upload.css'), 'utf8');
const flat = css.replace(/\s+/g, ' ');

describe('upload styles', () => {
  it.each(INPUT_SIZES.filter((size) => size !== 'md'))(
    'takes the %s chip height from its token',
    (size) => {
      expect(flat).toContain(
        `.forge-upload[data-size='${size}'] { --forge-upload-chip-height: var(--forge-upload-chip-height-${size}); }`,
      );
    },
  );

  it('cuts long file names short with an ellipsis', () => {
    expect(flat).toContain(
      '.forge-upload-chip-name { min-inline-size: 0; overflow: hidden; text-overflow: ellipsis;',
    );
  });
});
