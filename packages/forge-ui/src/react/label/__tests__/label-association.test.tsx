import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Flex } from '../../flex/index.ts';

import { Label } from '../label.tsx';

describe('label association', () => {
  it('names the control it points to with htmlFor, and focuses it on click', async () => {
    const user = userEvent.setup();
    render(
      <Flex direction="column">
        <Label htmlFor="email">Email</Label>
        <input id="email" type="email" />
      </Flex>,
    );
    const input = screen.getByLabelText('Email');

    expect(input.id).toBe('email');

    await user.click(screen.getByText('Email'));

    expect(document.activeElement).toBe(input);
  });

  it('names a control wrapped inside it, and toggles it on click', async () => {
    const user = userEvent.setup();
    render(
      <Label>
        <input type="checkbox" />
        Email me about new features
      </Label>,
    );
    const checkbox = screen.getByLabelText<HTMLInputElement>(
      'Email me about new features',
    );

    expect(checkbox.checked).toBe(false);

    await user.click(screen.getByText('Email me about new features'));

    expect(checkbox.checked).toBe(true);
  });

  it('still names its control when disabled', () => {
    render(
      <Flex direction="column">
        <Label htmlFor="name" disabled>
          Name
        </Label>
        <input id="name" disabled />
      </Flex>,
    );

    expect(screen.getByLabelText('Name').id).toBe('name');
  });
});
