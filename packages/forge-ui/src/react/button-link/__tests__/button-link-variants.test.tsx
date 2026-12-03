import { render, screen } from '@testing-library/react';

import {
  BUTTON_ANIMATIONS,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
} from '../../button/constants.ts';

import { ButtonLink } from '../button-link.tsx';

describe('button link variants', () => {
  it.each(BUTTON_VARIANTS)('sets data-variant="%s"', (variant) => {
    render(
      <ButtonLink href="/" variant={variant}>
        Home
      </ButtonLink>,
    );

    expect(screen.getByRole('link').dataset['variant']).toBe(variant);
  });

  it.each(BUTTON_SIZES)('sets data-size="%s"', (size) => {
    render(
      <ButtonLink href="/" size={size}>
        Home
      </ButtonLink>,
    );

    expect(screen.getByRole('link').dataset['size']).toBe(size);
  });

  it.each(BUTTON_ANIMATIONS.filter((value) => value !== 'none'))(
    'sets data-animation="%s"',
    (animation) => {
      render(
        <ButtonLink href="/" animation={animation}>
          Home
        </ButtonLink>,
      );

      expect(screen.getByRole('link').dataset['animation']).toBe(animation);
    },
  );
});
