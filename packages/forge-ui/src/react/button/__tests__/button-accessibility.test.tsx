import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { AddIcon, NextIcon } from '../../../icons/index.ts';
import { Flex } from '../../flex/index.ts';

import { Button } from '../button.tsx';
import { BUTTON_VARIANTS } from '../constants.ts';

describe('button accessibility', () => {
  it('has no axe violations in any variant or state', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        {BUTTON_VARIANTS.map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
        <Button disabled>Disabled</Button>
        <Button disabled focusableWhenDisabled>
          Focusable when disabled
        </Button>
        <Button nativeButton={false} render={<span />}>
          Non-native
        </Button>
        <Button startIcon={<AddIcon />}>New project</Button>
        <Button endIcon={<NextIcon />}>Continue</Button>
      </Flex>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
