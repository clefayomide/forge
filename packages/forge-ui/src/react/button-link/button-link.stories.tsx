import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { ExternalLinkIcon, NextIcon } from '../../icons/index.ts';
import {
  BUTTON_ANIMATIONS,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
} from '../button/constants.ts';

import { ButtonLink } from './button-link.tsx';

const usage = `
A link that looks like a Button. It renders a real \`<a>\`, so screen readers announce a link, Enter follows it, and it can be opened in a new tab. Same variants, sizes, animations and icons as \`Button\`.

- **When to use:** a call to action that navigates ("See pricing", "Get started"). Use \`Button\` for actions that don't navigate, and a plain text link inside sentences.
- **Router links:** pass your router's link to \`render\`: \`render={<Link href="/pricing" />}\`.
- **Accessibility:** links can't be disabled; don't render a ButtonLink that goes nowhere. For a link that opens a new tab, say so in the label and add an \`ExternalLinkIcon\`.
- **Do** describe the destination ("View invoice"), not "Click here".
- **Don't** use it to submit forms or trigger actions.
`;

const meta = {
  title: 'Components/ButtonLink',
  component: ButtonLink,
  // Stories don't navigate away from Storybook.
  args: { href: '#pricing', children: 'See pricing' },
  argTypes: {
    variant: { control: 'select', options: BUTTON_VARIANTS },
    size: { control: 'inline-radio', options: BUTTON_SIZES },
    animation: { control: 'inline-radio', options: BUTTON_ANIMATIONS },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof ButtonLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', {
      name: 'See pricing',
    });

    await expect(link).toHaveAttribute('href', '#pricing');

    await userEvent.tab();
    await expect(link).toHaveFocus();
  },
};

export const Secondary: Story = { args: { variant: 'secondary' } };

export const Outline: Story = { args: { variant: 'outline' } };

export const Ghost: Story = { args: { variant: 'ghost' } };

export const WithEndIcon: Story = {
  args: { endIcon: <NextIcon />, children: 'Get started' },
};

/** Opens in a new tab: the label says so, and the icon shows it. */
export const External: Story = {
  args: {
    variant: 'outline',
    href: 'https://base-ui.com',
    target: '_blank',
    rel: 'noreferrer',
    endIcon: <ExternalLinkIcon />,
    children: 'Base UI docs (opens in a new tab)',
  },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link');

    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('data-end-icon');
  },
};

/** Hover or press each link. Under reduced motion only the colour and shadow change. */
export const Animations: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
      {BUTTON_ANIMATIONS.map((animation) => (
        <ButtonLink key={animation} {...args} animation={animation}>
          {animation}
        </ButtonLink>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const links = within(canvasElement).getAllByRole('link');

    await expect(links.map((l) => l.dataset['animation'] ?? 'none')).toEqual([
      ...BUTTON_ANIMATIONS,
    ]);
  },
};

/** Every variant at every size; it should match Button exactly. */
export const Matrix: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      {BUTTON_SIZES.map((size) => (
        <div
          key={size}
          style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}
        >
          {BUTTON_VARIANTS.map((variant) => (
            <ButtonLink key={variant} {...args} variant={variant} size={size}>
              {variant}
            </ButtonLink>
          ))}
        </div>
      ))}
    </div>
  ),
};
