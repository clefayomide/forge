import { render, screen } from '@testing-library/react';

import { Flex } from '../flex.tsx';

describe('flex render', () => {
  it('renders a semantic element and keeps the layout attributes', () => {
    render(
      <Flex render={<nav aria-label="Main" />} gap="xs">
        Links
      </Flex>,
    );
    const nav = screen.getByRole('navigation', { name: 'Main' });

    expect(nav.className).toBe('forge-flex');
    expect(nav.dataset['gap']).toBe('xs');
  });

  it('renders a list, so its children stay list items', () => {
    render(
      <Flex render={<ul />} gap="sm">
        <li>One</li>
        <li>Two</li>
      </Flex>,
    );

    expect(screen.getByRole('list').tagName).toBe('UL');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('passes the state to a render function', () => {
    render(
      <Flex
        direction="column"
        render={(props, state) => (
          <section {...props} data-from-state={state.direction} />
        )}
      >
        Content
      </Flex>,
    );

    expect(screen.getByText('Content').dataset['fromState']).toBe('column');
  });
});
