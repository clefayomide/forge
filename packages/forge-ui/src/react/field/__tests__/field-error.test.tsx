import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Input } from '../../input/index.ts';

import { Field } from '../index.ts';

function RequiredEmail() {
  return (
    <Field.Root validationMode="onChange">
      <Field.Label>Email</Field.Label>
      <Input required type="email" />
      <Field.Error match="valueMissing">Enter your email.</Field.Error>
      <Field.Error match="typeMismatch">That's not an email.</Field.Error>
    </Field.Root>
  );
}

describe('field error', () => {
  it('shows nothing while the field is valid', async () => {
    const user = userEvent.setup();
    render(<RequiredEmail />);

    await user.type(screen.getByLabelText('Email'), 'ada@example.com');

    expect(screen.queryByText('Enter your email.')).toBeNull();
    expect(screen.queryByText("That's not an email.")).toBeNull();
  });

  it('shows the error that matches, in small destructive Text, and describes the control with it', async () => {
    const user = userEvent.setup();
    render(<RequiredEmail />);
    const input = screen.getByLabelText('Email');

    await user.type(input, 'ada');
    const error = screen.getByText("That's not an email.");

    expect(error.className).toBe('forge-text forge-field-error');
    expect(error.dataset['size']).toBe('sm');
    expect(input.getAttribute('aria-describedby')).toContain(error.id);
    expect(screen.queryByText('Enter your email.')).toBeNull();
  });

  it('switches to the error that matches next', async () => {
    const user = userEvent.setup();
    render(<RequiredEmail />);
    const input = screen.getByLabelText('Email');

    await user.type(input, 'ada');
    await user.clear(input);

    expect(screen.getByText('Enter your email.')).toBeDefined();
    expect(screen.queryByText("That's not an email.")).toBeNull();
  });
});
