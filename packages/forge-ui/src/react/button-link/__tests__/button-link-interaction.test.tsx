import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ButtonLink } from '../button-link.tsx';

describe('button link interaction', () => {
  it('is followed by click and by Enter', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: { preventDefault: () => void }) => {
      event.preventDefault();
    });
    render(
      <ButtonLink href="/pricing" onClick={onClick}>
        See pricing
      </ButtonLink>,
    );

    await user.tab();

    expect(screen.getByRole('link')).toBe(document.activeElement);

    await user.keyboard('{Enter}');
    await user.click(screen.getByRole('link'));

    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('is not activated by Space, like any link', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: { preventDefault: () => void }) => {
      event.preventDefault();
    });
    render(
      <ButtonLink href="/pricing" onClick={onClick}>
        See pricing
      </ButtonLink>,
    );

    await user.tab();
    await user.keyboard('{Enter}');

    expect(onClick).toHaveBeenCalledTimes(1);

    await user.keyboard(' ');

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
