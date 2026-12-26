// @vitest-environment node
// Forced colours (Windows high contrast) replace every fill, border and text
// colour with a few system colours. A state shown only by colour (pressed,
// files dragged over, invalid) disappears, so each one needs a forced-colours
// rule that shows it some other way.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  forcedColorProblems,
  mediaRules,
  withoutMedia,
} from '../../../tooling/media/index.ts';

const FORCED = 'forced-colors: active';

const srcDir = fileURLToPath(new URL('../../', import.meta.url));
const read = (path: string) => readFileSync(join(srcDir, path), 'utf8');

const cssFiles = readdirSync(srcDir, { recursive: true, encoding: 'utf8' })
  .filter((path) => path.endsWith('.css'))
  .map((path) => path.split('\\').join('/'));

const states = [
  { state: 'pressed', pattern: /\[data-pressed\]/ },
  { state: 'dragging', pattern: /\[data-dragging\]/ },
  { state: 'invalid', pattern: /\[data-invalid\]|\[aria-invalid=/ },
];

// One case per stylesheet and state it styles.
const styled = cssFiles.flatMap((file) =>
  states
    .filter(({ pattern }) => pattern.test(withoutMedia(read(file), FORCED)))
    .map((state) => ({ file, ...state })),
);

describe('source forced colours', () => {
  it('finds the states that only colour shows', () => {
    expect(styled.map(({ file, state }) => `${file} ${state}`)).toEqual(
      expect.arrayContaining([
        'react/mode-toggle/mode-toggle.css pressed',
        'react/upload-dropzone/upload-dropzone.css dragging',
        'react/input/input.css invalid',
        'internal/file-selection/file-selection.css invalid',
      ]),
    );
  });

  it.each(styled)(
    '$file shows the $state state in forced colours',
    ({ file, pattern }) => {
      const selectors = mediaRules(read(file), FORCED).map((r) => r.selector);

      expect(selectors.filter((s) => pattern.test(s))).not.toEqual([]);
    },
  );

  it('sets colours in forced colours only from the system palette, opted out of forcing', () => {
    const problems = cssFiles.flatMap((file) =>
      mediaRules(read(file), FORCED).flatMap((rule) =>
        forcedColorProblems(rule).map((p) => `${file} ${rule.selector}: ${p}`),
      ),
    );

    expect(problems).toEqual([]);
  });
});
