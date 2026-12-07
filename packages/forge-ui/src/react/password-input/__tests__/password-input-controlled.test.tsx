import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { vi } from 'vitest';

import { Button } from '../../button/index.ts';

import { PasswordInput } from '../password-input.tsx';
import { renderPasswordInput } from './password-input.mock.tsx';

describe('password input controlled', () => {
  it('starts shown with defaultVisible', () => {
    const { input, toggle } = renderPasswordInput({ defaultVisible: true });

    expect(input().type).toBe('text');
    expect(toggle().getAttribute('aria-pressed')).toBe('true');
  });

  it('follows visible and reports presses through onVisibleChange', async () => {
    const onVisibleChange = vi.fn();
    const { user, input, toggle } = renderPasswordInput({
      visible: false,
      onVisibleChange,
    });

    await user.click(toggle());

    expect(onVisibleChange).toHaveBeenCalledWith(true);
    // Controlled: nothing changes until the parent passes visible={true}.
    expect(input().type).toBe('password');
  });

  it('shows the password when the parent updates visible', async () => {
    function Controlled() {
      const [visible, setVisible] = useState(false);

      return (
        <PasswordInput
          aria-label="Password"
          visible={visible}
          onVisibleChange={setVisible}
        />
      );
    }

    const { user, input, toggle, rerender } = renderPasswordInput();
    rerender(<Controlled />);

    await user.click(toggle());

    expect(input().type).toBe('text');
  });

  it('stays shown after a submit when a controlled parent keeps visible', async () => {
    const user = userEvent.setup();
    render(
      <form onSubmit={(event) => event.preventDefault()}>
        <PasswordInput
          aria-label="Password"
          visible
          onVisibleChange={vi.fn()}
        />
        <Button type="submit">Sign in</Button>
      </form>,
    );

    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(screen.getByLabelText<HTMLInputElement>('Password').type).toBe(
      'text',
    );
    expect(
      screen
        .getByRole('button', { name: 'Show password' })
        .getAttribute('aria-pressed'),
    ).toBe('true');
  });
});
