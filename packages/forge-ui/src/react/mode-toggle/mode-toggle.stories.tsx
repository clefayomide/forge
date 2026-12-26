import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { Flex } from '../flex/index.ts';
import { Text } from '../text/index.ts';
import { ThemeProvider } from '../theme-provider/index.ts';

import { MODE_TOGGLE_ANIMATIONS, MODE_TOGGLE_SIZES } from './constants.ts';
import { ModeToggle } from './mode-toggle.tsx';

// Stories keep their own key, so trying them doesn't change an app's saved theme.
const STORY_STORAGE_KEY = 'forge-storybook-theme';

const usage = `
Three buttons to choose the light, system or dark theme. Built on Base UI's \`ToggleGroup\` and \`Toggle\`; it reads and sets the theme through \`useTheme\`, so it must be inside a \`ThemeProvider\`.

- **When to use:** in a header, settings page or footer, wherever users change the theme. For one dark-mode on/off button, build a \`ButtonIcon\` with \`useTheme\` instead.
- **Accessibility:** a group named "Theme", with a named toggle button per theme (\`aria-pressed\` shows the current one). Tab reaches the group, the arrow keys move between buttons, Enter or Space chooses. No button is pressed during server rendering and hydration, because the theme isn't known yet. With more contrast the pressed button gets an edge, and in forced colours it takes the system highlight (try both in DevTools › Rendering). With \`animation="slide"\` the pressed fill slides between buttons; reduced motion fades it in place.
- **Do** translate the names with \`labels\` in apps that aren't in English.
- **Don't** add a visible text label next to each icon; the icons and their names are enough.

In Storybook, the toolbar's theme switch also sets the \`dark\` class; choosing a theme here wins until the toolbar changes it again.
`;

const meta = {
  title: 'Components/ModeToggle',
  component: ModeToggle,
  decorators: [
    (Story) => (
      <ThemeProvider storageKey={STORY_STORAGE_KEY}>
        <Story />
      </ThemeProvider>
    ),
  ],
  argTypes: {
    size: { control: 'inline-radio', options: MODE_TOGGLE_SIZES },
    animation: { control: 'inline-radio', options: MODE_TOGGLE_ANIMATIONS },
    disabled: { control: 'boolean' },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof ModeToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Choose a theme: the page switches, and the choice is saved for next time. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.ownerDocument.documentElement;
    const dark = canvas.getByRole('button', { name: 'Dark' });
    const light = canvas.getByRole('button', { name: 'Light' });

    await expect(canvas.getByRole('group', { name: 'Theme' })).toBeDefined();

    await userEvent.click(dark);
    await expect(dark.getAttribute('aria-pressed')).toBe('true');
    await expect(root.classList.contains('dark')).toBe(true);

    await userEvent.click(light);
    await expect(light.getAttribute('aria-pressed')).toBe('true');
    await expect(dark.getAttribute('aria-pressed')).toBe('false');
    await expect(root.classList.contains('dark')).toBe(false);
  },
};

export const Small: Story = { args: { size: 'sm' } };

export const Medium: Story = { args: { size: 'md' } };

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const buttons = within(canvasElement).getAllByRole('button');

    for (const button of buttons) {
      await expect(button.hasAttribute('data-disabled')).toBe(true);
    }
  },
};

/** `labels` translates the accessible names; any left out keep their English default. */
export const TranslatedLabels: Story = {
  args: {
    labels: {
      group: 'Thème',
      light: 'Clair',
      system: 'Système',
      dark: 'Sombre',
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('group', { name: 'Thème' })).toBeDefined();
    await expect(canvas.getByRole('button', { name: 'Sombre' }).tagName).toBe(
      'BUTTON',
    );
  },
};

/**
 * Choose a theme in each row. `spin` turns the chosen icon; `fade`
 * cross-fades the page into the new theme; `circle-reveal` grows it from the
 * button (both where the browser supports view transitions); `slide` moves
 * the pressed fill to the button you choose. Under reduced motion `spin`
 * stops, `circle-reveal` fades and `slide`'s fill fades in place.
 */
export const Animations: Story = {
  render: (args) => (
    <Flex direction="column" gap="md">
      {MODE_TOGGLE_ANIMATIONS.map((animation) => (
        <Flex key={animation} gap="md" align="center">
          <ModeToggle {...args} animation={animation} />
          <Text size="sm" tone="muted" mono>
            {animation}
          </Text>
        </Flex>
      ))}
    </Flex>
  ),
  play: async ({ canvasElement }) => {
    const groups = within(canvasElement).getAllByRole('group');

    await expect(
      groups.map((group) => group.dataset['animation'] ?? 'none'),
    ).toEqual([...MODE_TOGGLE_ANIMATIONS]);
  },
};
