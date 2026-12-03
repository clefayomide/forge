import { render, screen } from '@testing-library/react';

import { Grid } from '../grid.tsx';

describe('grid defaults', () => {
  it('renders a one-column grid: a div with only the forge class', () => {
    render(<Grid data-testid="grid">Content</Grid>);
    const grid = screen.getByTestId('grid');

    expect(grid.tagName).toBe('DIV');
    expect(grid.className).toBe('forge-grid');
    expect(Object.keys(grid.dataset)).toEqual(['testid']);
  });

  it('spreads other props onto the element', () => {
    render(
      <Grid data-testid="grid" id="plans" aria-label="Plans">
        Content
      </Grid>,
    );
    const grid = screen.getByTestId('grid');

    expect(grid.id).toBe('plans');
    expect(grid.getAttribute('aria-label')).toBe('Plans');
  });
});
