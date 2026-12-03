import { render, screen } from '@testing-library/react';

import { Heading } from '../heading.tsx';

describe('heading render', () => {
  it('replaces the element and keeps the styling', () => {
    render(
      <Heading
        level={3}
        render={<div role="heading" aria-level={3} data-custom="" />}
      >
        Custom
      </Heading>,
    );
    const heading = screen.getByRole('heading', { level: 3 });

    expect(heading.tagName).toBe('DIV');
    expect(heading.hasAttribute('data-custom')).toBe(true);
    expect(heading.className).toBe('forge-heading');
    expect(heading.dataset['size']).toBe('md');
  });

  it('passes the state to a render function', () => {
    render(
      <Heading
        level={4}
        render={(props, state) => (
          <h4 {...props} data-from-state={String(state.level)} />
        )}
      >
        Title
      </Heading>,
    );

    expect(screen.getByRole('heading').dataset['fromState']).toBe('4');
  });
});
