import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { animationRules } from '../../../../tooling/motion/index.ts';

import { LABEL_ANIMATIONS } from '../constants.ts';
import { Label } from '../label.tsx';

// Read from disk: Vitest runs with `css: false`, so CSS imports are empty.
const css = readFileSync(join(import.meta.dirname, '../label.css'), 'utf8');
const animated = LABEL_ANIMATIONS.filter((a) => a !== 'none');

describe('label animations', () => {
  it.each(animated)('renders data-animation="%s"', (animation) => {
    render(
      <Label data-testid="label" animation={animation}>
        Email
      </Label>,
    );

    expect(screen.getByTestId('label').dataset['animation']).toBe(animation);
  });

  it('renders no data-animation for none', () => {
    render(
      <Label data-testid="label" animation="none">
        Email
      </Label>,
    );

    expect(screen.getByTestId('label').hasAttribute('data-animation')).toBe(
      false,
    );
  });

  it('styles exactly the declared values, each with a reduced-motion rule', () => {
    const rules = animationRules(css);

    expect(rules.motion).toEqual([...animated].sort());
    expect(rules.reducedMotion).toEqual([...animated].sort());
  });

  it('rejects an unknown value at compile time', () => {
    // @ts-expect-error 'slide-up' is not a Label animation.
    render(<Label animation="slide-up">Email</Label>);

    expect(screen.getByText('Email')).toBeDefined();
  });
});
