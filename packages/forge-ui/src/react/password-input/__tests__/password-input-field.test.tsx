import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';

import { PasswordInput } from '../password-input.tsx';

describe('password input field', () => {
  it('is labelled by a Field.Label, and the button controls that input', () => {
    render(
      <Field.Root>
        <Field.Label>Password</Field.Label>
        <PasswordInput />
        <Field.Description>At least 12 characters.</Field.Description>
      </Field.Root>,
    );
    const input = screen.getByLabelText('Password', { selector: 'input' });

    expect(input.getAttribute('aria-describedby')).not.toBeNull();
    expect(
      screen
        .getByRole('button', { name: 'Show password' })
        .getAttribute('aria-controls'),
    ).toBe(input.id);
  });
});
