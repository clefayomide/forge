// @vitest-environment node
// Source-wide interaction rules: hover feedback only where the device can
// hover (it would stick after a tap), and every pressable element responds
// the moment it is pressed, without the browser's own tap highlight.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  respondsToPress,
  ruleDeclarations,
  ungatedHoverSelectors,
} from '../../../tooling/interaction/index.ts';

const srcDir = fileURLToPath(new URL('../../', import.meta.url));
const read = (path: string) => readFileSync(join(srcDir, path), 'utf8');

const cssFiles = readdirSync(srcDir, { recursive: true, encoding: 'utf8' })
  .filter((path) => path.endsWith('.css'))
  .map((path) => path.split('\\').join('/'));

// Elements people press, by the stylesheet that styles them.
const pressable = [
  { file: 'react/button/button.css', selector: '.forge-button' },
  {
    file: 'react/mode-toggle/mode-toggle.css',
    selector: '.forge-mode-toggle-item',
  },
  {
    file: 'react/upload-dropzone/upload-dropzone.css',
    selector: '.forge-upload-dropzone-area',
  },
  {
    file: 'react/upload-gallery/upload-gallery.css',
    selector: '.forge-upload-gallery-add',
  },
  {
    file: 'react/upload-avatar/upload-avatar.css',
    selector: '.forge-upload-avatar-preview',
  },
];

// Buttons drawn smaller than the minimum target size, which pad their hit area.
const smallTargets = [
  'react/mode-toggle/mode-toggle.css',
  'react/upload/upload.css',
];

describe('source interaction', () => {
  it('covers every component stylesheet', () => {
    expect(cssFiles).toEqual(
      expect.arrayContaining(pressable.map(({ file }) => file)),
    );
  });

  it('applies hover feedback only where the device can hover', () => {
    const offenders = cssFiles.flatMap((file) =>
      ungatedHoverSelectors(read(file)).map(
        (selector) => `${file}: ${selector}`,
      ),
    );

    expect(offenders, offenders.join('\n')).toEqual([]);
  });

  it.each(pressable)(
    '$selector responds when pressed',
    ({ file, selector }) => {
      expect(respondsToPress(read(file), selector)).toBe(true);
    },
  );

  it.each(pressable)(
    '$selector replaces the tap highlight and the double-tap delay',
    ({ file, selector }) => {
      const declarations = ruleDeclarations(read(file), selector);

      expect(declarations).toContain(
        '-webkit-tap-highlight-color: transparent',
      );
      expect(declarations).toContain('touch-action: manipulation');
    },
  );

  it.each(smallTargets)(
    '%s pads small buttons to the minimum target size',
    (file) => {
      expect(read(file)).toMatch(
        /::before\s*\{[^}]*var\(--forge-target-size-min\)/,
      );
    },
  );
});
