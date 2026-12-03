import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { CloseIcon, MenuIcon, MoreIcon } from '../../../icons/index.ts';
import { BUTTON_VARIANTS } from '../../button/constants.ts';

import { ButtonIcon } from '../button-icon.tsx';

describe('button icon accessibility', () => {
  it('has no axe violations in any variant or state', async () => {
    const { container } = render(
      <main>
        {BUTTON_VARIANTS.map((variant) => (
          <ButtonIcon key={variant} variant={variant} aria-label={variant}>
            <MoreIcon />
          </ButtonIcon>
        ))}
        <ButtonIcon aria-label="Close" disabled>
          <CloseIcon />
        </ButtonIcon>
        <span id="menu-label">Open menu</span>
        <ButtonIcon aria-labelledby="menu-label">
          <MenuIcon />
        </ButtonIcon>
      </main>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
