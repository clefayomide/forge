import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { Flex } from '../flex/index.ts';
import { INPUT_ANIMATIONS, INPUT_SIZES } from '../input/constants.ts';

import { PasswordInput } from './password-input.tsx';

const usage = `
A password field: an Input with a button that shows or hides the password.

- **When to use:** sign-in, sign-up and change-password forms. Set \`autoComplete\` to \`current-password\` or \`new-password\` so password managers fill or save it.
- **Accessibility:** the button is a toggle named "Show password"; \`aria-pressed\` says whether the password is shown. Pressing it with a pointer keeps the caret in the input; keyboard users reach it with Tab.
- **Security:** the password is hidden again when its form submits, so browsers still treat it as a password.
- **Do** translate the button's name with \`labels\` when the page isn't in English.
- **Don't** use it for values that aren't secret, such as a PIN shown on screen; use Input.
`;

const meta = {
  title: 'Components/PasswordInput',
  component: PasswordInput,
  args: { 'aria-label': 'Password', defaultValue: 'correct horse battery' },
  argTypes: {
    size: { control: 'inline-radio', options: INPUT_SIZES },
    animation: { control: 'inline-radio', options: INPUT_ANIMATIONS },
    disabled: { control: 'boolean' },
    defaultVisible: { control: 'boolean' },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof PasswordInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText<HTMLInputElement>('Password');

    await expect(input.type).toBe('password');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Show password' }),
    );
    await expect(input.type).toBe('text');
  },
};

export const Small: Story = { args: { size: 'sm' } };

export const Medium: Story = { args: { size: 'md' } };

export const Large: Story = { args: { size: 'lg' } };

/** Starts with the password shown. */
export const Visible: Story = { args: { defaultVisible: true } };

/** The input and the button are both disabled. */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button')).toBeDisabled();
  },
};

/** `aria-invalid` turns the border and focus ring destructive, as on Input. */
export const Invalid: Story = { args: { 'aria-invalid': true } };

/** The button's name translated with `labels`. */
export const TranslatedLabels: Story = {
  args: {
    'aria-label': 'Mot de passe',
    labels: { show: 'Afficher le mot de passe' },
  },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Afficher le mot de passe',
      }),
    ).toBeDefined();
  },
};

/** Input's animations, passed through: focus each to see `ring` and `glow`. */
export const Animations: Story = {
  render: (args) => (
    <Flex direction="column" gap="sm">
      {INPUT_ANIMATIONS.map((animation) => (
        <PasswordInput
          key={animation}
          {...args}
          aria-label={animation}
          animation={animation}
        />
      ))}
    </Flex>
  ),
  play: async ({ canvasElement }) => {
    const inputs = [...canvasElement.querySelectorAll('.forge-input')];

    await expect(
      inputs.map((i) => (i as HTMLElement).dataset['animation'] ?? 'none'),
    ).toEqual([...INPUT_ANIMATIONS]);
  },
};
