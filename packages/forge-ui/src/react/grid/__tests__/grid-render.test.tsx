import { render, screen } from '@testing-library/react';

import { Grid } from '../grid.tsx';

describe('grid render', () => {
  it('renders a semantic element and keeps the layout attributes', () => {
    render(
      <Grid render={<section aria-label="Plans" />} columns={3} gap="md">
        Cards
      </Grid>,
    );
    const section = screen.getByRole('region', { name: 'Plans' });

    expect(section.className).toBe('forge-grid');
    expect(section.dataset['columns']).toBe('3');
    expect(section.dataset['gap']).toBe('md');
  });

  it('renders a list, so its children stay list items', () => {
    render(
      <Grid render={<ul />} columns="auto" gap="sm">
        <li>One</li>
        <li>Two</li>
      </Grid>,
    );

    expect(screen.getByRole('list').tagName).toBe('UL');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('passes the state to a render function', () => {
    render(
      <Grid
        columns="auto"
        render={(props, state) => (
          <section {...props} data-from-state={state.columns} />
        )}
      >
        Content
      </Grid>,
    );

    expect(screen.getByText('Content').dataset['fromState']).toBe('auto');
  });
});
