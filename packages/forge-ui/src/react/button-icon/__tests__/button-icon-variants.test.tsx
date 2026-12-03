import { render, screen } from '@testing-library/react';

import { CloseIcon } from '../../../icons/index.ts';
import {
  BUTTON_ANIMATIONS,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
} from '../../button/constants.ts';

import { ButtonIcon } from '../button-icon.tsx';

describe('button icon variants', () => {
  it.each(BUTTON_VARIANTS)('sets data-variant="%s"', (variant) => {
    render(
      <ButtonIcon aria-label="Close" variant={variant}>
        <CloseIcon />
      </ButtonIcon>,
    );

    expect(screen.getByRole('button').dataset['variant']).toBe(variant);
  });

  it.each(BUTTON_SIZES)('sets data-size="%s"', (size) => {
    render(
      <ButtonIcon aria-label="Close" size={size}>
        <CloseIcon />
      </ButtonIcon>,
    );

    expect(screen.getByRole('button').dataset['size']).toBe(size);
  });

  it.each(BUTTON_ANIMATIONS.filter((value) => value !== 'none'))(
    'sets data-animation="%s"',
    (animation) => {
      render(
        <ButtonIcon aria-label="Close" animation={animation}>
          <CloseIcon />
        </ButtonIcon>,
      );

      expect(screen.getByRole('button').dataset['animation']).toBe(animation);
    },
  );
});
