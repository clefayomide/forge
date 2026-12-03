import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { CloseIcon, MenuIcon, MoreIcon } from '../../../icons/index.ts';
import { BUTTON_VARIANTS } from '../../button/constants.ts';
import { Flex } from '../../flex/index.ts';
import { Text } from '../../text/index.ts';

import { ButtonIcon } from '../button-icon.tsx';

describe('button icon accessibility', () => {
  it('has no axe violations in any variant or state', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        {BUTTON_VARIANTS.map((variant) => (
          <ButtonIcon key={variant} variant={variant} aria-label={variant}>
            <MoreIcon />
          </ButtonIcon>
        ))}
        <ButtonIcon aria-label="Close" disabled>
          <CloseIcon />
        </ButtonIcon>
        <Text id="menu-label" render={<span />}>
          Open menu
        </Text>
        <ButtonIcon aria-labelledby="menu-label">
          <MenuIcon />
        </ButtonIcon>
      </Flex>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
