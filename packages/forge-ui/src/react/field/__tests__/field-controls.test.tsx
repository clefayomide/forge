import { render, screen } from '@testing-library/react';

import { PasswordInput } from '../../password-input/index.ts';
import { Textarea } from '../../textarea/index.ts';
import { Upload } from '../../upload/index.ts';

import { Field } from '../index.ts';

describe('field controls', () => {
  it.each([
    ['Textarea', <Textarea key="t" />, 'TEXTAREA'],
    ['PasswordInput', <PasswordInput key="p" />, 'INPUT'],
    ['Upload', <Upload key="u" />, 'INPUT'],
  ] as const)('labels and describes %s', (_, control, tag) => {
    render(
      <Field.Root>
        <Field.Label>Value</Field.Label>
        {control}
        <Field.Description>A hint.</Field.Description>
      </Field.Root>,
    );
    const element = screen.getByLabelText('Value');

    expect(element.tagName).toBe(tag);
    expect(element.getAttribute('aria-describedby')).toContain(
      screen.getByText('A hint.').id,
    );
  });
});
