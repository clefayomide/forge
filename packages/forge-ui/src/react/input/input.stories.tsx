import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Button } from '../button/index.ts';
import { Flex } from '../flex/index.ts';

import { INPUT_ANIMATIONS, INPUT_SIZES } from './constants.ts';
import { Input } from './input.tsx';

const usage = `
A single-line text field: a native \`<input>\`, built on Base UI's \`Input\`.

- **When to use:** short free text such as names, emails, passwords, search terms and numbers. Use Textarea for several lines.
- **Types:** text-like types and \`file\` only; not \`checkbox\`, \`radio\`, \`range\` or \`color\` (use Checkbox, Switch or Select).
- **Labelling:** every Input needs a label: a \`Label\` with \`htmlFor\`, a Base UI Field around it, or \`aria-label\` when the purpose is visible some other way (a search icon). A placeholder is not a label.
- **Invalid:** set \`aria-invalid\` when its value is wrong, and describe the error with \`aria-describedby\`. Inside a Field, validation sets it for you.
- **Do** match the input's \`size\` to the buttons beside it; the heights line up.
- **Don't** disable an input just to show a value; use \`readOnly\`, which stays focusable and readable.
`;

const meta = {
  title: 'Components/Input',
  component: Input,
  args: { 'aria-label': 'Email', placeholder: 'you@example.com' },
  argTypes: {
    size: { control: 'inline-radio', options: INPUT_SIZES },
    animation: { control: 'inline-radio', options: INPUT_ANIMATIONS },
    disabled: { control: 'boolean' },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'number', 'url', 'tel'],
    },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Email' });

    await userEvent.type(input, 'ada@example.com');
    await expect(input).toHaveValue('ada@example.com');
  },
};

export const Small: Story = { args: { size: 'sm' } };

export const Medium: Story = { args: { size: 'md' } };

export const Large: Story = { args: { size: 'lg' } };

/** With a value. */
export const Filled: Story = {
  args: { defaultValue: 'ada@example.com' },
};

/** Dimmed, skipped by Tab, and doesn't accept typing. */
export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'ada@example.com' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox')).toBeDisabled();
  },
};

/** `aria-invalid` turns the border, and the focus ring, destructive. */
export const Invalid: Story = {
  args: { 'aria-invalid': true, defaultValue: 'ada@' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox')).toBeInvalid();
  },
};

/** Read-only: focusable and selectable, but not editable. */
export const ReadOnly: Story = {
  args: { readOnly: true, defaultValue: 'acme-prod' },
};

/** The same styling for every text-like type, and for a file picker. */
export const Types: Story = {
  render: () => (
    <Flex direction="column" gap="sm">
      <Input aria-label="Password" type="password" defaultValue="hunter22" />
      <Input aria-label="Search" type="search" placeholder="Search" />
      <Input aria-label="Seats" type="number" defaultValue={5} />
      <Input aria-label="Attachment" type="file" />
    </Flex>
  ),
};

/**
 * Focus each input to see `ring` and `glow`. `shake` plays when the input
 * becomes invalid: press Validate. Under reduced motion nothing moves; the
 * glow appears without fading in.
 */
export const Animations: Story = {
  render: function Render(args) {
    const [invalid, setInvalid] = useState(false);

    return (
      <Flex direction="column" gap="sm" align="start">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setInvalid(!invalid)}
        >
          {invalid ? 'Reset' : 'Validate'}
        </Button>
        {INPUT_ANIMATIONS.map((animation) => (
          <Input
            key={animation}
            {...args}
            aria-label={animation}
            placeholder={animation}
            animation={animation}
            aria-invalid={animation === 'shake' ? invalid : undefined}
          />
        ))}
      </Flex>
    );
  },
  play: async ({ canvasElement }) => {
    const inputs = [...canvasElement.querySelectorAll('.forge-input')];

    await expect(
      inputs.map((i) => (i as HTMLElement).dataset['animation'] ?? 'none'),
    ).toEqual([...INPUT_ANIMATIONS]);
  },
};
