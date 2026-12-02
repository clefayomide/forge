import { render, screen } from '@testing-library/react';

import { PlusIcon } from '../plus-icon.tsx';

describe('icon labelling', () => {
  it('becomes an image named by aria-label', () => {
    render(<PlusIcon aria-label="Add" />);

    const icon = screen.getByRole('img', { name: 'Add' });
    expect(icon.hasAttribute('aria-hidden')).toBe(false);
  });

  it('becomes an image named by aria-labelledby', () => {
    render(
      <>
        <span id="label">Add item</span>
        <PlusIcon aria-labelledby="label" />
      </>,
    );

    expect(screen.getByRole('img', { name: 'Add item' })).toBeDefined();
  });
});
