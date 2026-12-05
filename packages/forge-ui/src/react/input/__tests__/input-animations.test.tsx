import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { animationRules } from '../../../../tooling/motion/index.ts';

import { INPUT_ANIMATIONS } from '../constants.ts';
import { Input } from '../input.tsx';

// Read from disk: Vitest runs with `css: false`, so CSS imports are empty.
const css = readFileSync(join(import.meta.dirname, '../input.css'), 'utf8');
const animated = INPUT_ANIMATIONS.filter((a) => a !== 'none');
const [outside = '', reduced = ''] = css.split(
  '@media (prefers-reduced-motion: reduce)',
);

// Selectors of the rules that declare `property`.
const selectors = (text: string, property: string) =>
  [...text.matchAll(new RegExp(`([^{};/]+)\\{[^{}]*${property}`, 'g'))].map(
    ([, selector]) => (selector ?? '').replace(/\s+/g, ' ').trim(),
  );

describe('input animations', () => {
  it.each(animated)('renders data-animation="%s"', (animation) => {
    render(<Input aria-label="Email" animation={animation} />);

    expect(screen.getByRole('textbox').dataset['animation']).toBe(animation);
  });

  it('renders no data-animation for none', () => {
    render(<Input aria-label="Email" animation="none" />);

    expect(screen.getByRole('textbox').hasAttribute('data-animation')).toBe(
      false,
    );
  });

  it('styles exactly the declared values, each with a reduced-motion rule', () => {
    const rules = animationRules(css);

    expect(rules.motion).toEqual([...animated].sort());
    expect(rules.reducedMotion).toEqual([...animated].sort());
  });

  it('stops motion with the same selectors that start it, so the reduced rules win', () => {
    // A media query adds no specificity: a shorter selector would lose.
    const stopping = selectors(reduced, '(?:animation|transition):');

    expect(stopping).toHaveLength(animated.length);
    for (const selector of stopping) {
      expect(selectors(outside, '(?:animation|box-shadow):')).toContain(
        selector,
      );
    }
  });

  it('rejects an unknown value at compile time', () => {
    // @ts-expect-error 'press' is not an Input animation.
    render(<Input aria-label="Email" animation="press" />);

    expect(screen.getByRole('textbox')).toBeDefined();
  });
});
