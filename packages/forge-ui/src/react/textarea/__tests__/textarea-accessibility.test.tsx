import { Field } from '@base-ui/react/field';
import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { Flex } from '../../flex/index.ts';
import { Label } from '../../label/index.ts';

import { Textarea } from '../textarea.tsx';

describe('textarea accessibility', () => {
  it('has no axe violations labelled, in a Field, invalid, disabled and growing', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" />
        <Field.Root>
          <Field.Label>Bio</Field.Label>
          <Textarea resize="auto" />
          <Field.Description>A few lines about you.</Field.Description>
        </Field.Root>
        <Textarea aria-label="Invalid notes" aria-invalid />
        <Textarea aria-label="Disabled notes" disabled />
      </Flex>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
