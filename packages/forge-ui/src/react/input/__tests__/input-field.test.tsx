import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Input } from '../input.tsx';

describe('input field', () => {
  it('is labelled and described by the Field parts around it', () => {
    render(
      <Field.Root>
        <Field.Label>Email</Field.Label>
        <Input />
        <Field.Description>We never share it.</Field.Description>
      </Field.Root>,
    );

    expect(
      screen.getByRole('textbox', {
        name: 'Email',
        description: 'We never share it.',
      }),
    ).toBeDefined();
  });

  it('sets data-invalid and aria-invalid when the Field validates it as invalid', async () => {
    const user = userEvent.setup();
    render(
      <Field.Root validationMode="onBlur">
        <Field.Label>Email</Field.Label>
        <Input required />
        <Field.Error match="valueMissing">Enter an email.</Field.Error>
      </Field.Root>,
    );
    const input = screen.getByRole('textbox', { name: 'Email' });

    expect(input.hasAttribute('data-invalid')).toBe(false);

    // Base UI leaves an untouched empty field alone, so type and clear it.
    await user.type(input, 'a');
    await user.clear(input);
    await user.tab();

    expect(input.hasAttribute('data-invalid')).toBe(true);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByText('Enter an email.')).toBeDefined();
  });

  it('marks the input filled once it has a value', async () => {
    const user = userEvent.setup();
    render(
      <Field.Root>
        <Field.Label>Name</Field.Label>
        <Input />
      </Field.Root>,
    );
    const input = screen.getByRole('textbox', { name: 'Name' });

    expect(input.hasAttribute('data-filled')).toBe(false);

    await user.type(input, 'A');

    expect(input.hasAttribute('data-filled')).toBe(true);
  });

  it('is disabled by a disabled Field', () => {
    render(
      <Field.Root disabled>
        <Field.Label>Email</Field.Label>
        <Input />
      </Field.Root>,
    );

    const input = screen.getByRole<HTMLInputElement>('textbox', {
      name: 'Email',
    });

    expect(input.disabled).toBe(true);
    expect(input.hasAttribute('data-disabled')).toBe(true);
  });
});
