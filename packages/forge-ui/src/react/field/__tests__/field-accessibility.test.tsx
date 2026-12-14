import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { Flex } from '../../flex/index.ts';
import { Input } from '../../input/index.ts';
import { Textarea } from '../../textarea/index.ts';

import { Field } from '../index.ts';

describe('field accessibility', () => {
  it('has no axe violations valid, invalid and disabled', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Flex render={<main />} direction="column" gap="md">
        <Field.Root validationMode="onChange">
          <Field.Label>Email</Field.Label>
          <Input required type="email" />
          <Field.Description>Work email.</Field.Description>
          <Field.Error>Enter a valid email.</Field.Error>
        </Field.Root>
        <Field.Root disabled>
          <Field.Label>Notes</Field.Label>
          <Textarea />
        </Field.Root>
      </Flex>,
    );
    await user.type(screen.getByLabelText('Email'), 'ada');

    expect(screen.getByText('Enter a valid email.')).toBeDefined();
    expect(await axeViolations(container)).toEqual([]);
  });
});
