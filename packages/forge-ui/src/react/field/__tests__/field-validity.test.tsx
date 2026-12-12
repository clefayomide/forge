import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Input } from '../../input/index.ts';

import { Field } from '../index.ts';

describe('field validity', () => {
  it("renders its children function with the field's validity", async () => {
    const user = userEvent.setup();
    render(
      <Field.Root validationMode="onChange">
        <Field.Label>Code</Field.Label>
        <Input minLength={4} />
        <Field.Validity>
          {(validity) => (
            <output>{validity.validity.tooShort ? 'too short' : 'ok'}</output>
          )}
        </Field.Validity>
      </Field.Root>,
    );

    await user.type(screen.getByLabelText('Code'), 'ab');

    expect(screen.getByRole('status').textContent).toBe('too short');

    await user.type(screen.getByLabelText('Code'), 'cd');

    expect(screen.getByRole('status').textContent).toBe('ok');
  });
});
