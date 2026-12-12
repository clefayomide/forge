import { render, screen } from '@testing-library/react';

import { Input } from '../../input/index.ts';

import { Field } from '../index.ts';

describe('field description', () => {
  it('describes the control, in small muted Text', () => {
    render(
      <Field.Root>
        <Field.Label>Email</Field.Label>
        <Input />
        <Field.Description>We never share it.</Field.Description>
      </Field.Root>,
    );
    const description = screen.getByText('We never share it.');
    const input = screen.getByLabelText('Email');

    expect(description.tagName).toBe('P');
    expect(description.className).toBe('forge-text forge-field-description');
    expect(description.dataset['size']).toBe('sm');
    expect(description.dataset['tone']).toBe('muted');
    expect(input.getAttribute('aria-describedby')).toContain(description.id);
  });
});
