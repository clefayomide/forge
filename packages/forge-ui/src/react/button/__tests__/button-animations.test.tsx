import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { animationRules } from '../../../../tooling/motion/index.ts';

import { Button } from '../button.tsx';
import { BUTTON_ANIMATIONS } from '../constants.ts';

// Read from disk: Vitest runs with `css: false`, so CSS imports are empty.
const css = readFileSync(join(import.meta.dirname, '../button.css'), 'utf8');
const animated = BUTTON_ANIMATIONS.filter((a) => a !== 'none');

describe('button animations', () => {
  it.each(animated)('renders data-animation="%s"', (animation) => {
    render(<Button animation={animation}>Save</Button>);

    expect(screen.getByRole('button').dataset['animation']).toBe(animation);
  });

  it('renders no data-animation for none', () => {
    render(<Button animation="none">Save</Button>);

    expect(screen.getByRole('button').hasAttribute('data-animation')).toBe(
      false,
    );
  });

  it('styles exactly the declared values, each with a reduced-motion rule', () => {
    const rules = animationRules(css);

    expect(rules.motion).toEqual([...animated].sort());
    expect(rules.reducedMotion).toEqual([...animated].sort());
  });

  it('rejects an unknown value at compile time', () => {
    // @ts-expect-error 'spin' is not a Button animation.
    render(<Button animation="spin">Save</Button>);

    expect(screen.getByRole('button')).toBeDefined();
  });
});
