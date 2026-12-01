import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';

import { Button } from '../button.tsx';
import { BUTTON_VARIANTS } from '../constants.ts';

describe('button accessibility', () => {
  it('has no axe violations in any variant or state', async () => {
    const { container } = render(
      <main>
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
        <Button aria-label="Close">
          <svg aria-hidden="true" viewBox="0 0 16 16" />
        </Button>
      </main>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
