import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { animationRules } from '../../../../tooling/motion/index.ts';

import { TEXT_ANIMATIONS } from '../constants.ts';
import { Text } from '../text.tsx';

// Read from disk: Vitest runs with `css: false`, so CSS imports are empty.
const css = readFileSync(join(import.meta.dirname, '../text.css'), 'utf8');
const animated = TEXT_ANIMATIONS.filter((a) => a !== 'none');

describe('text animations', () => {
  it.each(animated)('renders data-animation="%s"', (animation) => {
    render(
      <Text data-testid="text" animation={animation}>
        Copy
      </Text>,
    );

    expect(screen.getByTestId('text').dataset['animation']).toBe(animation);
  });

  it('renders no data-animation for none', () => {
    render(
      <Text data-testid="text" animation="none">
        Copy
      </Text>,
    );

    expect(screen.getByTestId('text').hasAttribute('data-animation')).toBe(
      false,
    );
  });

  it('styles exactly the declared values, each with a reduced-motion rule', () => {
    const rules = animationRules(css);

    expect(rules.motion).toEqual([...animated].sort());
    expect(rules.reducedMotion).toEqual([...animated].sort());
  });

  it('rejects an unknown value at compile time', () => {
    // @ts-expect-error 'spin' is not a Text animation.
    render(<Text animation="spin">Copy</Text>);

    expect(screen.getByText('Copy')).toBeDefined();
  });
});
