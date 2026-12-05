import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { Flex } from '../../flex/index.ts';

import { Label } from '../label.tsx';

describe('label accessibility', () => {
  it('has no axe violations for each way of naming a control', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        <Label htmlFor="email" animation="fade-in">
          Email
        </Label>
        <input id="email" type="email" />
        <Label>
          <input type="checkbox" />
          Email me about new features
        </Label>
        <Label htmlFor="name" disabled>
          Name
        </Label>
        <input id="name" disabled />
        <Flex role="group" aria-labelledby="plan-label">
          <Label id="plan-label" render={<span />}>
            Plan
          </Label>
        </Flex>
      </Flex>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
