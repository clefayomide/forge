import { render, screen } from '@testing-library/react';

import { Button } from '../button.tsx';
import { BUTTON_SIZES, BUTTON_VARIANTS } from '../constants.ts';

describe('button variants and sizes', () => {
  it.each(BUTTON_VARIANTS)('renders data-variant="%s"', (variant) => {
    render(<Button variant={variant}>Save</Button>);

    expect(screen.getByRole('button').dataset['variant']).toBe(variant);
  });

  it.each(BUTTON_SIZES)('renders data-size="%s"', (size) => {
    render(<Button size={size}>Save</Button>);

    expect(screen.getByRole('button').dataset['size']).toBe(size);
  });
});
