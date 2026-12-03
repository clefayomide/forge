import { render, screen } from '@testing-library/react';

import { HEADING_SIZES } from '../constants.ts';
import { Heading } from '../heading.tsx';

describe('heading sizes', () => {
  it.each(HEADING_SIZES)('sets data-size="%s"', (size) => {
    render(<Heading size={size}>Title</Heading>);

    expect(screen.getByRole('heading').dataset['size']).toBe(size);
  });

  it('keeps the level when the size is changed', () => {
    render(
      <Heading level={1} size="sm">
        Page title
      </Heading>,
    );
    const heading = screen.getByRole('heading', { level: 1 });

    expect(heading.dataset['size']).toBe('sm');
  });
});
