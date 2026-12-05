import { render, screen } from '@testing-library/react';

import { Input } from '../input.tsx';

describe('input render', () => {
  it('passes the props and state to a render function', () => {
    render(
      <Input
        aria-label="Search"
        render={(props, state) => (
          <input
            {...props}
            type="search"
            data-disabled-from={String(state.disabled)}
          />
        )}
      />,
    );
    const input = screen.getByRole<HTMLInputElement>('searchbox', {
      name: 'Search',
    });

    expect(input.className).toBe('forge-input');
    expect(input.dataset['size']).toBe('md');
    expect(input.dataset['disabledFrom']).toBe('false');
  });
});
