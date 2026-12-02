import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';

import { Button } from '../button.tsx';

describe('button render prop', () => {
  it('keeps button semantics and Forge styling on a non-button element', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const ref = createRef<HTMLElement>();
    render(
      <Button
        ref={ref}
        nativeButton={false}
        render={<span />}
        variant="outline"
        onClick={onClick}
      >
        Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Save' });

    expect(button.tagName).toBe('SPAN');
    expect(button.tabIndex).toBe(0);
    expect(button.className).toBe('forge-button');
    expect(button.dataset['variant']).toBe('outline');
    expect(ref.current).toBe(button);

    await user.tab();
    expect(button).toBe(document.activeElement);

    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('passes the state to a render function', () => {
    render(
      <Button
        disabled
        render={(props, state) => (
          <button {...props} data-state-disabled={String(state.disabled)} />
        )}
      >
        Save
      </Button>,
    );

    expect(screen.getByRole('button').dataset['stateDisabled']).toBe('true');
  });
});
