import { Field } from '@base-ui/react/field';
import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { Flex } from '../../flex/index.ts';

import { INPUT_SIZES } from '../constants.ts';
import { Input } from '../input.tsx';

describe('input accessibility', () => {
  it('has no axe violations across sizes and states', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        {INPUT_SIZES.map((size) => (
          <Input key={size} aria-label={`Name ${size}`} size={size} />
        ))}
        <Input aria-label="Disabled" disabled defaultValue="acme" />
        <Input aria-label="Invalid" aria-invalid animation="shake" />
        <Input aria-label="Password" type="password" />
        <Field.Root>
          <Field.Label>Email</Field.Label>
          <Input type="email" />
          <Field.Description>We never share it.</Field.Description>
        </Field.Root>
      </Flex>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
