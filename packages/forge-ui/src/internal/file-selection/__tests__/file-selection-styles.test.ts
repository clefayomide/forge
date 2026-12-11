// @vitest-environment node
// Tests run with `css: false`, so this checks the shared stylesheet itself.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { animationRules } from '../../../../tooling/motion/index.ts';

import { UPLOAD_ANIMATIONS } from '../constants.ts';

const css = readFileSync(
  join(import.meta.dirname, '../file-selection.css'),
  'utf8',
);
const flat = css.replace(/\s+/g, ' ');
const animated = UPLOAD_ANIMATIONS.filter((a) => a !== 'none');

describe('file selection styles', () => {
  it('dims the root when disabled by the prop, a fieldset or a Field', () => {
    expect(flat).toContain(
      '.forge-upload-root:is([data-disabled], :has(> .forge-upload-input:disabled)) { cursor: not-allowed; opacity: var(--forge-opacity-disabled);',
    );
  });

  it('hides the input without display: none, so it keeps focus and validation', () => {
    expect(flat).toContain('clip-path: inset(50%);');
    expect(flat).not.toContain('display: none');
  });

  it('shows the focus ring on the trigger while the input has focus', () => {
    expect(flat).toContain(
      '.forge-upload-root:has(> .forge-upload-input:focus-visible) .forge-upload-trigger { outline: var(--forge-ring-width) solid var(--forge-ring);',
    );
  });

  it('turns the trigger destructive while the input is invalid', () => {
    expect(flat).toContain(
      ".forge-upload-root:has( > .forge-upload-input:is([data-invalid], [aria-invalid='true']) ) .forge-upload-trigger { --forge-button-edge: var(--forge-destructive);",
    );
  });

  it('styles exactly the declared animations, each with a reduced-motion rule', () => {
    const rules = animationRules(css);

    expect(rules.motion).toEqual([...animated].sort());
    expect(rules.reducedMotion).toEqual([...animated].sort());
  });
});
