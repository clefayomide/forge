import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { CloseIcon } from '../../../icons/index.ts';

import { ButtonIcon } from '../button-icon.tsx';

describe('button icon interaction', () => {
  it('is activated by click, Enter and Space', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <ButtonIcon aria-label="Close" onClick={onClick}>
        <CloseIcon />
      </ButtonIcon>,
    );

    await user.tab();

    expect(screen.getByRole('button')).toBe(document.activeElement);

    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    await user.click(screen.getByRole('button'));

    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('ignores activation while disabled', async () => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });
    const onClick = vi.fn();
    render(
      <ButtonIcon aria-label="Close" disabled onClick={onClick}>
        <CloseIcon />
      </ButtonIcon>,
    );

    await user.click(screen.getByRole('button'));

    expect(onClick).not.toHaveBeenCalled();
  });
});
