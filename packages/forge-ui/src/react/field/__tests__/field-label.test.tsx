import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Input } from '../../input/index.ts';

import { Field } from '../index.ts';

describe('field label', () => {
  it("labels the control in its Field, with Label's styles", () => {
    render(
      <Field.Root>
        <Field.Label>Email</Field.Label>
        <Input />
      </Field.Root>,
    );
    const label = screen.getByText('Email');

    expect(label.tagName).toBe('LABEL');
    expect(label.className).toBe('forge-label forge-field-label');
    expect(screen.getByLabelText('Email').tagName).toBe('INPUT');
  });

  it('focuses the control when clicked', async () => {
    const user = userEvent.setup();
    render(
      <Field.Root>
        <Field.Label>Email</Field.Label>
        <Input />
      </Field.Root>,
    );

    await user.click(screen.getByText('Email'));

    expect(document.activeElement).toBe(screen.getByLabelText('Email'));
  });

  it('adds className after its forge classes', () => {
    render(
      <Field.Root>
        <Field.Label className="caps">Email</Field.Label>
        <Input />
      </Field.Root>,
    );

    expect(screen.getByText('Email').className).toBe(
      'forge-label forge-field-label caps',
    );
  });
});
