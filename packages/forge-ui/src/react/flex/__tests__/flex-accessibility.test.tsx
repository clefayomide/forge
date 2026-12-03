import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';

import { Flex } from '../flex.tsx';

describe('flex accessibility', () => {
  it('has no axe violations as a page layout with landmarks and a list', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="md">
        <Flex render={<nav aria-label="Sections" />} gap="xs">
          <Flex render={<ul />} gap="xs">
            <li>Billing</li>
            <li>Members</li>
          </Flex>
        </Flex>
        <Flex justify="between" align="center" wrap>
          <span>Plan</span>
          <span>Pro</span>
        </Flex>
      </Flex>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
