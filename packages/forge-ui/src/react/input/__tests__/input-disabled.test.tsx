import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Input } from '../input.tsx';

describe('input disabled', () => {
  it('accepts typing when enabled', async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Name" />);

    await user.type(screen.getByRole('textbox'), 'Ada');

    expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('Ada');
  });

  it('is skipped by Tab, ignores typing and sets data-disabled when disabled', async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Name" disabled />);
    const input = screen.getByRole<HTMLInputElement>('textbox');

    await user.tab();

    expect(document.activeElement).toBe(document.body);

    await user.type(input, 'Ada');

    expect(input.value).toBe('');
    expect(input.disabled).toBe(true);
    expect(input.hasAttribute('data-disabled')).toBe(true);
  });
});
