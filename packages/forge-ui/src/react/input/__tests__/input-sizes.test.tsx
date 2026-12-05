import { render, screen } from '@testing-library/react';

import { INPUT_SIZES } from '../constants.ts';
import { Input } from '../input.tsx';

describe('input sizes', () => {
  it.each(INPUT_SIZES)('sets data-size="%s"', (size) => {
    render(<Input aria-label="Email" size={size} />);

    expect(screen.getByRole('textbox').dataset['size']).toBe(size);
  });
});
