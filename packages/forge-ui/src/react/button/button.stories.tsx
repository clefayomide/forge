import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { AddIcon, NextIcon } from '../../icons/index.ts';

import { Button } from './button.tsx';
import {
  BUTTON_ANIMATIONS,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
} from './constants.ts';

const usage = `
Triggers an action, such as submitting a form or opening a dialog. Built on Base UI's \`Button\`.

- **When to use:** one \`primary\` button for the main action of a view; \`secondary\`, \`outline\` or \`ghost\` for the rest; \`destructive\` only for actions that delete data or cannot be undone.
- **Accessibility:** renders a native \`<button type="button">\`. Icons passed to \`startIcon\` or \`endIcon\` are decorative; for a button with only an icon, use \`ButtonIcon\`. Use \`focusableWhenDisabled\` for a button that becomes disabled while it has focus (a pending submit), so focus isn't lost.
- **Do** keep the label a short verb ("Save", "Delete project"). Labels stay on one line, so a long label widens the button instead of wrapping.
- **Don't** use a Button to navigate to another page; use \`ButtonLink\`.
`;

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Button', onClick: fn() },
  argTypes: {
    variant: { control: 'select', options: BUTTON_VARIANTS },
    size: { control: 'inline-radio', options: BUTTON_SIZES },
    animation: { control: 'inline-radio', options: BUTTON_ANIMATIONS },
    disabled: { control: 'boolean' },
    focusableWhenDisabled: { control: 'boolean' },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button');

    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const Secondary: Story = { args: { variant: 'secondary' } };

export const Outline: Story = { args: { variant: 'outline' } };

export const Ghost: Story = { args: { variant: 'ghost' } };

export const Destructive: Story = {
  args: { variant: 'destructive', children: 'Delete project' },
};

export const Small: Story = { args: { size: 'sm' } };

export const Medium: Story = { args: { size: 'md' } };

export const Large: Story = { args: { size: 'lg' } };

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button');

    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(button).toBeDisabled();
  },
};

export const FocusableWhenDisabled: Story = {
  args: { disabled: true, focusableWhenDisabled: true, children: 'Saving…' },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button');

    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(button).toHaveAttribute('aria-disabled', 'true');

    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** `startIcon` goes before the label; the padding on that side is tightened. */
export const StartIcon: Story = {
  args: { variant: 'outline', startIcon: <AddIcon />, children: 'New project' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'New project',
    });

    await expect(button).toHaveAttribute('data-start-icon');
    await expect(button.firstElementChild?.tagName).toBe('svg');
  },
};

/** `endIcon` goes after the label. */
export const EndIcon: Story = {
  args: { endIcon: <NextIcon />, children: 'Continue' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Continue',
    });

    await expect(button).toHaveAttribute('data-end-icon');
    await expect(button.lastElementChild?.tagName).toBe('svg');
  },
};

/** Hover or press each button. Under reduced motion only the colour and shadow change. */
export const Animations: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
      {BUTTON_ANIMATIONS.map((animation) => (
        <Button key={animation} {...args} animation={animation}>
          {animation}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const buttons = within(canvasElement).getAllByRole('button');

    await expect(buttons.map((b) => b.dataset['animation'] ?? 'none')).toEqual([
      ...BUTTON_ANIMATIONS,
    ]);
  },
};

/** Every variant at every size, to compare in light and dark mode. */
export const Matrix: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      {BUTTON_SIZES.map((size) => (
        <div
          key={size}
          style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}
        >
          {BUTTON_VARIANTS.map((variant) => (
            <Button key={variant} {...args} variant={variant} size={size}>
              {variant}
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
};
