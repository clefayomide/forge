import { render, screen } from '@testing-library/react';
import type { RenderResult } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { UserEvent } from '@testing-library/user-event';
import type { ComponentProps } from 'react';

import { PasswordInput } from '../password-input.tsx';

/** Renders a PasswordInput named "Password", and returns its parts. */
interface RenderedPasswordInput extends RenderResult {
  user: UserEvent;
  input: () => HTMLInputElement;
  toggle: () => HTMLElement;
}

export function renderPasswordInput(
  props: Partial<ComponentProps<typeof PasswordInput>> = {},
): RenderedPasswordInput {
  const user = userEvent.setup();
  const result = render(<PasswordInput aria-label="Password" {...props} />);

  return {
    ...result,
    user,
    input: () => screen.getByLabelText<HTMLInputElement>('Password'),
    toggle: () => screen.getByRole('button'),
  };
}
