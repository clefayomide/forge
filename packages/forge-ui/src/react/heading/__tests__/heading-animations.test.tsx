import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { animationRules } from '../../../../tooling/motion/index.ts';

import { HEADING_ANIMATIONS } from '../constants.ts';
import { Heading } from '../heading.tsx';

// Read from disk: Vitest runs with `css: false`, so CSS imports are empty.
const css = readFileSync(join(import.meta.dirname, '../heading.css'), 'utf8');
const animated = HEADING_ANIMATIONS.filter((a) => a !== 'none');

describe('heading animations', () => {
  it.each(animated)('renders data-animation="%s"', (animation) => {
    render(<Heading animation={animation}>Title</Heading>);

    expect(screen.getByRole('heading').dataset['animation']).toBe(animation);
  });

  it('renders no data-animation for none', () => {
    render(<Heading animation="none">Title</Heading>);

    expect(screen.getByRole('heading').hasAttribute('data-animation')).toBe(
      false,
    );
  });

  it('styles exactly the declared values, each with a reduced-motion rule', () => {
    const rules = animationRules(css);

    expect(rules.motion).toEqual([...animated].sort());
    expect(rules.reducedMotion).toEqual([...animated].sort());
  });

  it('rejects an unknown value at compile time', () => {
    // @ts-expect-error 'spin' is not a Heading animation.
    render(<Heading animation="spin">Title</Heading>);

    expect(screen.getByRole('heading')).toBeDefined();
  });
});
