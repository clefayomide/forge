import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { Flex } from '../../flex/index.ts';
import { Label } from '../../label/index.ts';

import { PasswordInput } from '../password-input.tsx';

describe('password input accessibility', () => {
  it('has no axe violations hidden, shown and disabled', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        <Label htmlFor="current">Current password</Label>
        <PasswordInput id="current" autoComplete="current-password" />
        <Label htmlFor="new">New password</Label>
        <PasswordInput id="new" autoComplete="new-password" defaultVisible />
        <PasswordInput aria-label="Disabled password" disabled />
      </Flex>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
