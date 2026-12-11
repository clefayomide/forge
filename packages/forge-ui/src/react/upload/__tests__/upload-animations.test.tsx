import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { animationRules } from '../../../../tooling/motion/index.ts';
import { UPLOAD_ANIMATIONS } from '../../../internal/file-selection/index.ts';

import { renderUpload } from './upload.mock.tsx';

// Read from disk: Vitest runs with `css: false`, so CSS imports are empty.
// The animation rules are shared by every upload component.
const css = readFileSync(
  join(
    import.meta.dirname,
    '../../../internal/file-selection/file-selection.css',
  ),
  'utf8',
);
const animated = UPLOAD_ANIMATIONS.filter((a) => a !== 'none');

describe('upload animations', () => {
  it.each(animated)('renders data-animation="%s" on the root', (animation) => {
    const { root } = renderUpload({ animation });

    expect(root().dataset['animation']).toBe(animation);
  });

  it('renders no data-animation for none', () => {
    const { root } = renderUpload({ animation: 'none' });

    expect(root().hasAttribute('data-animation')).toBe(false);
  });

  it('styles exactly the declared values, each with a reduced-motion rule', () => {
    const rules = animationRules(css);

    expect(rules.motion).toEqual([...animated].sort());
    expect(rules.reducedMotion).toEqual([...animated].sort());
  });
});
