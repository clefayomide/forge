import { render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { animationRules } from '../../../../tooling/motion/index.ts';

import { FIELD_ANIMATIONS } from '../constants.ts';
import { Field } from '../index.ts';

// Read from disk: Vitest runs with `css: false`, so CSS imports are empty.
const css = readFileSync(join(import.meta.dirname, '../field.css'), 'utf8');
const animated = FIELD_ANIMATIONS.filter((a) => a !== 'none');

describe('field animations', () => {
  it.each(animated)('renders data-animation="%s" on the root', (animation) => {
    const { container } = render(<Field.Root animation={animation} />);

    expect(
      (container.firstElementChild as HTMLElement).dataset['animation'],
    ).toBe(animation);
  });

  it('renders no data-animation for none', () => {
    const { container } = render(<Field.Root />);

    expect(container.firstElementChild?.hasAttribute('data-animation')).toBe(
      false,
    );
  });

  it('styles exactly the declared values, each with a reduced-motion rule', () => {
    const rules = animationRules(css);

    expect(rules.motion).toEqual([...animated].sort());
    expect(rules.reducedMotion).toEqual([...animated].sort());
  });
});
