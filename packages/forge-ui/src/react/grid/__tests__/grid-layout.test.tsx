import { render, screen } from '@testing-library/react';

import { SPACE_SIZES } from '../../../internal/spacing/index.ts';

import { GRID_ALIGNS, GRID_COLUMNS, GRID_JUSTIFIES } from '../constants.ts';
import { Grid } from '../grid.tsx';

const nonDefault = <T,>(values: readonly T[], fallback: T) =>
  values.filter((value) => value !== fallback);

describe('grid layout', () => {
  it.each(nonDefault(GRID_COLUMNS, 1))('sets data-columns="%s"', (columns) => {
    render(
      <Grid data-testid="grid" columns={columns}>
        Content
      </Grid>,
    );

    expect(screen.getByTestId('grid').dataset['columns']).toBe(String(columns));
  });

  it.each(nonDefault(SPACE_SIZES, 'none'))('sets data-gap="%s"', (gap) => {
    render(
      <Grid data-testid="grid" gap={gap}>
        Content
      </Grid>,
    );

    expect(screen.getByTestId('grid').dataset['gap']).toBe(gap);
  });

  it.each(nonDefault(GRID_ALIGNS, 'stretch'))(
    'sets data-align="%s"',
    (align) => {
      render(
        <Grid data-testid="grid" align={align}>
          Content
        </Grid>,
      );

      expect(screen.getByTestId('grid').dataset['align']).toBe(align);
    },
  );

  it.each(nonDefault(GRID_JUSTIFIES, 'stretch'))(
    'sets data-justify="%s"',
    (justify) => {
      render(
        <Grid data-testid="grid" justify={justify}>
          Content
        </Grid>,
      );

      expect(screen.getByTestId('grid').dataset['justify']).toBe(justify);
    },
  );

  it('leaves default values off the element', () => {
    render(
      <Grid
        data-testid="grid"
        columns={1}
        gap="none"
        align="stretch"
        justify="stretch"
      >
        Content
      </Grid>,
    );

    expect(Object.keys(screen.getByTestId('grid').dataset)).toEqual(['testid']);
  });

  it('rejects a column count off the scale at compile time', () => {
    // @ts-expect-error 13 is more columns than Grid supports.
    render(<Grid columns={13}>Content</Grid>);

    expect(screen.getByText('Content')).toBeDefined();
  });

  it('rejects a gap off the spacing scale at compile time', () => {
    // @ts-expect-error 'huge' is not a size of the spacing scale.
    render(<Grid gap="huge">Content</Grid>);

    expect(screen.getByText('Content')).toBeDefined();
  });
});
