import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

import { Textarea } from '../textarea.tsx';

describe('textarea field', () => {
  it('is labelled and described by the Field', () => {
    render(
      <Field.Root>
        <Field.Label>Bio</Field.Label>
        <Textarea />
        <Field.Description>A few lines about you.</Field.Description>
      </Field.Root>,
    );
    const textarea = screen.getByLabelText('Bio');

    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea.getAttribute('aria-describedby')).not.toBeNull();
  });

  it('is marked filled, then invalid when a required value is cleared', async () => {
    const user = userEvent.setup();
    render(
      <Field.Root validationMode="onChange">
        <Field.Label>Bio</Field.Label>
        <Textarea required />
        <Field.Error match="valueMissing">Tell us about you.</Field.Error>
      </Field.Root>,
    );
    const textarea = screen.getByLabelText('Bio');

    await user.type(textarea, 'Hi');

    expect(textarea.hasAttribute('data-filled')).toBe(true);
    expect(textarea.hasAttribute('data-invalid')).toBe(false);

    await user.clear(textarea);

    expect(textarea.hasAttribute('data-invalid')).toBe(true);
    expect(screen.getByText('Tell us about you.')).toBeDefined();
  });

  it('is disabled by a disabled Field', () => {
    render(
      <Field.Root disabled>
        <Field.Label>Bio</Field.Label>
        <Textarea />
      </Field.Root>,
    );

    expect(screen.getByLabelText<HTMLTextAreaElement>('Bio').disabled).toBe(
      true,
    );
  });

  it('keeps Field working when the caller adds focus, change and blur handlers', async () => {
    const user = userEvent.setup();
    const onFocus = vi.fn();
    const onChange = vi.fn();
    const onBlur = vi.fn();
    render(
      <Field.Root validationMode="onBlur">
        <Field.Label>Bio</Field.Label>
        <Textarea
          required
          onFocus={onFocus}
          onChange={onChange}
          onBlur={onBlur}
        />
      </Field.Root>,
    );
    const textarea = screen.getByLabelText('Bio');

    await user.click(textarea);

    expect(textarea.hasAttribute('data-focused')).toBe(true);

    await user.type(textarea, 'a');
    await user.clear(textarea);
    await user.tab();

    expect(textarea.hasAttribute('data-touched')).toBe(true);
    expect(textarea.hasAttribute('data-invalid')).toBe(true);
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });
});
