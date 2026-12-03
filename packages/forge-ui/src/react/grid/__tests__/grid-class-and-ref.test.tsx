import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { Grid } from '../grid.tsx';

describe('grid class and ref', () => {
  it('adds a string className after the forge class', () => {
    render(
      <Grid data-testid="grid" className="plans">
        Content
      </Grid>,
    );

    expect(screen.getByTestId('grid').className).toBe('forge-grid plans');
  });

  it('calls a className function with the grid state', () => {
    render(
      <Grid
        data-testid="grid"
        columns={3}
        gap="md"
        className={(state) => `cols-${state.columns}-${state.gap}`}
      >
        Content
      </Grid>,
    );

    expect(screen.getByTestId('grid').className).toBe('forge-grid cols-3-md');
  });

  it('forwards the ref to the element', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Grid data-testid="grid" ref={ref}>
        Content
      </Grid>,
    );

    expect(ref.current).toBe(screen.getByTestId('grid'));
  });
});
