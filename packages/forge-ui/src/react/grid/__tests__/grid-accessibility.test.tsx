import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { Text } from '../../text/index.ts';

import { Grid } from '../grid.tsx';

describe('grid accessibility', () => {
  it('has no axe violations as a landmark holding a grid of list items', async () => {
    const { container } = render(
      <Grid render={<main />} gap="lg">
        <Grid render={<ul />} columns="auto" gap="md" align="start">
          <li>Starter</li>
          <li>Pro</li>
          <li>Enterprise</li>
        </Grid>
        <Grid columns={2} gap="xs" justify="center">
          <Text render={<span />}>Monthly</Text>
          <Text render={<span />}>Yearly</Text>
        </Grid>
      </Grid>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
