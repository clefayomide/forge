import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { FormEvent } from 'react';
import { vi } from 'vitest';

import { Button } from '../../button/index.ts';

import { PasswordInput } from '../password-input.tsx';

describe('password input form', () => {
  it('stays shown while typing, and hides the password when the form submits', async () => {
    const user = userEvent.setup();
    const onVisibleChange = vi.fn();
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <PasswordInput
          aria-label="Password"
          defaultVisible
          onVisibleChange={onVisibleChange}
        />
        <Button type="submit">Sign in</Button>
      </form>,
    );
    const input = screen.getByLabelText<HTMLInputElement>('Password');

    await user.type(input, 'hunter2');

    expect(input.type).toBe('text');

    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(input.type).toBe('password');
    expect(onVisibleChange).toHaveBeenCalledWith(false);
  });

  it('is already a password when the submit event reaches later listeners', async () => {
    const user = userEvent.setup();
    const typeAtSubmit: string[] = [];
    render(
      <form onSubmit={(event) => event.preventDefault()}>
        <PasswordInput aria-label="Password" defaultVisible />
        <Button type="submit">Sign in</Button>
      </form>,
    );
    const input = screen.getByLabelText<HTMLInputElement>('Password');
    // Added after PasswordInput's own listener, so it runs right after it,
    // before React re-renders.
    input.form?.addEventListener('submit', () => typeAtSubmit.push(input.type));

    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(typeAtSubmit).toEqual(['password']);
  });

  it('never submits the form from the show-password button', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <PasswordInput aria-label="Password" />
      </form>,
    );

    await user.click(screen.getByRole('button', { name: 'Show password' }));

    expect(onSubmit).not.toHaveBeenCalled();
  });
});
