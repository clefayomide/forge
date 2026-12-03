import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import {
  CloseIcon,
  MenuIcon,
  MoreIcon,
  SearchIcon,
} from '../../icons/index.ts';
import {
  BUTTON_ANIMATIONS,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
} from '../button/constants.ts';

import { ButtonIcon } from './button-icon.tsx';

const usage = `
A square button that shows only an icon, such as close, menu or more actions. It is a \`Button\`, with the same variants, sizes and animations; the default variant is \`ghost\`.

- **When to use:** compact, familiar actions in toolbars, headers and dialogs. If the icon isn't instantly clear, use a \`Button\` with a \`startIcon\` and a label instead.
- **Accessibility:** \`aria-label\` (or \`aria-labelledby\`) is required, and leaving it out is a type error. The icon itself stays decorative.
- **Do** name the action, not the icon: "Close", not "X".
- **Don't** put text in a ButtonIcon; use \`Button\`.
`;

const meta = {
  title: 'Components/ButtonIcon',
  component: ButtonIcon,
  args: { 'aria-label': 'Close', children: <CloseIcon />, onClick: fn() },
  argTypes: {
    variant: { control: 'select', options: BUTTON_VARIANTS },
    size: { control: 'inline-radio', options: BUTTON_SIZES },
    animation: { control: 'inline-radio', options: BUTTON_ANIMATIONS },
    disabled: { control: 'boolean' },
    children: { control: false },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof ButtonIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Close',
    });

    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    'aria-label': 'Search',
    children: <SearchIcon />,
  },
};

export const Primary: Story = {
  args: {
    variant: 'primary',
    'aria-label': 'More actions',
    children: <MoreIcon />,
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button');

    await userEvent.click(button, { pointerEventsCheck: 0 });
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(button).toBeDisabled();
  },
};

/** Named by a visible element elsewhere, through `aria-labelledby`. */
export const LabelledBy: Story = {
  render: ({ onClick }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <span id="menu-label">Menu</span>
      <ButtonIcon aria-labelledby="menu-label" onClick={onClick}>
        <MenuIcon />
      </ButtonIcon>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: 'Menu' }),
    ).toBeVisible();
  },
};

/** Hover or press each button. Under reduced motion only the colour and shadow change. */
export const Animations: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '0.75rem' }}>
      {BUTTON_ANIMATIONS.map((animation) => (
        <ButtonIcon
          key={animation}
          {...args}
          variant="outline"
          animation={animation}
          aria-label={animation}
        />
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

/** Every variant at every size; each stays square at its size's height. */
export const Matrix: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      {BUTTON_SIZES.map((size) => (
        <div
          key={size}
          style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}
        >
          {BUTTON_VARIANTS.map((variant) => (
            <ButtonIcon
              key={variant}
              {...args}
              variant={variant}
              size={size}
              aria-label={`${variant} ${size}`}
            />
          ))}
        </div>
      ))}
    </div>
  ),
};
