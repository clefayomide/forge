import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Button } from '../button/index.ts';
import { Flex } from '../flex/index.ts';
import { INPUT_ANIMATIONS, INPUT_SIZES } from '../input/constants.ts';

import { TEXTAREA_RESIZES } from './constants.ts';
import { Textarea } from './textarea.tsx';

const usage = `
A multi-line text field: Forge's Input rendered as a native \`<textarea>\`, so it has Input's sizes, states and animations and works inside a Base UI Field.

- **When to use:** text that runs over several lines: messages, comments, descriptions, notes. Use Input for one line.
- **Height:** \`rows\` sets the visible lines (3). \`resize\` decides the rest: \`vertical\` lets people drag it taller, \`none\` keeps it fixed, \`auto\` grows with the text up to a max height.
- **Labelling:** like Input, it needs a label: a \`Label\` with \`htmlFor\`, a Base UI Field, or \`aria-label\`. A placeholder is not a label.
- **Do** say how long the text can be, and set \`maxLength\` to match.
- **Don't** use \`resize="none"\` with few rows for long text; people can't see what they wrote.
`;

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: { 'aria-label': 'Message', placeholder: 'Write a message' },
  argTypes: {
    size: { control: 'inline-radio', options: INPUT_SIZES },
    resize: { control: 'inline-radio', options: TEXTAREA_RESIZES },
    animation: { control: 'inline-radio', options: INPUT_ANIMATIONS },
    rows: { control: 'number' },
    disabled: { control: 'boolean' },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox', {
      name: 'Message',
    });

    await userEvent.type(textarea, 'Hello{Enter}there');
    await expect(textarea).toHaveValue('Hello\nthere');
  },
};

export const Small: Story = { args: { size: 'sm' } };

export const Medium: Story = { args: { size: 'md' } };

export const Large: Story = { args: { size: 'lg' } };

/** With a value over several lines. */
export const Filled: Story = {
  args: {
    defaultValue:
      'Thanks for the quick reply.\nThe new invoice looks right; I will pay it on Friday.',
  },
};

/** `rows={6}`: a taller field for longer text. */
export const Rows: Story = { args: { rows: 6 } };

/** `resize="none"`: the height stays at `rows`. */
export const FixedHeight: Story = { args: { resize: 'none' } };

/**
 * `resize="auto"`: grows with the text, from `rows` lines up to
 * `--forge-textarea-max-height`, then scrolls. Type several lines to see it.
 */
export const AutoResize: Story = {
  args: { resize: 'auto', rows: 2 },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('textbox').dataset['resize'],
    ).toBe('auto');
  },
};

/** Dimmed, skipped by Tab, and doesn't accept typing. */
export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Nothing to add.' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox')).toBeDisabled();
  },
};

/** `aria-invalid` turns the border, and the focus ring, destructive. */
export const Invalid: Story = {
  args: { 'aria-invalid': true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('textbox')).toBeInvalid();
  },
};

/** Read-only: focusable and selectable, but not editable. */
export const ReadOnly: Story = {
  args: { readOnly: true, defaultValue: 'Order #4521 was shipped on Monday.' },
};

/**
 * Input's animations. Focus each to see `ring` and `glow`. `shake` plays
 * when it becomes invalid: press Validate. Under reduced motion nothing
 * moves; the glow appears without fading in.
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
          <Textarea
            key={animation}
            {...args}
            rows={2}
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
    const textareas = [...canvasElement.querySelectorAll('.forge-textarea')];

    await expect(
      textareas.map((t) => (t as HTMLElement).dataset['animation'] ?? 'none'),
    ).toEqual([...INPUT_ANIMATIONS]);
  },
};
