import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { Button } from '../button/index.ts';
import { Flex } from '../flex/index.ts';
import { Text } from '../text/index.ts';

import { ThemeProvider, useTheme } from './theme-provider.tsx';

// Stories keep their own key, so trying them doesn't change an app's saved theme.
const STORY_STORAGE_KEY = 'forge-storybook-theme';

const usage = `
Holds the light, dark or system theme: saves the user's choice in \`localStorage\`, follows the operating system for \`system\`, keeps open tabs in sync, and sets the \`dark\` class on \`<html>\`. It renders no element. Read and change the theme with \`useTheme()\`.

- **When to use:** once, around the whole app. Forge's tokens switch on the \`dark\` class, so every component follows.
- **Server rendering:** \`theme\` and \`resolvedTheme\` are \`undefined\` during server rendering and hydration, so server and browser markup match. Render \`getThemeScript()\` (from \`/theme-script\`) first in \`<head>\` so the page doesn't flash the wrong theme, and add \`suppressHydrationWarning\` to \`<html>\`.
- **Storage:** when \`localStorage\` is blocked or full, switching still works for the session.
- **Do** pass the same config (\`storageKey\`, \`defaultTheme\`) to ThemeProvider and \`getThemeScript\`.
- **Don't** nest ThemeProviders; there is one \`<html>\` class to set.

In Storybook, the toolbar's theme switch also sets that class; choosing a theme here wins until the toolbar changes it again.
`;

/** Shows what `useTheme` returns, with one button per theme. */
function ThemeControls() {
  const { theme, resolvedTheme, setTheme, themes } = useTheme();

  return (
    <Flex direction="column" gap="md" align="start">
      <Flex gap="sm">
        {themes.map((option) => (
          <Button
            key={option}
            variant={theme === option ? 'primary' : 'outline'}
            size="sm"
            aria-pressed={theme === option}
            onClick={() => setTheme(option)}
          >
            {option}
          </Button>
        ))}
      </Flex>
      <Text size="sm" tone="muted">
        Chosen:{' '}
        <Text render={<span />} size="sm" mono tone="default">
          {theme ?? 'unknown'}
        </Text>
        , shown:{' '}
        <Text render={<span />} size="sm" mono tone="default">
          {resolvedTheme ?? 'unknown'}
        </Text>
      </Text>
    </Flex>
  );
}

const meta = {
  title: 'Components/ThemeProvider',
  component: ThemeProvider,
  args: { storageKey: STORY_STORAGE_KEY },
  argTypes: {
    defaultTheme: {
      control: 'inline-radio',
      options: ['light', 'dark', 'system'],
    },
    storageKey: { control: 'text' },
  },
  render: (args) => (
    <ThemeProvider {...args}>
      <ThemeControls />
    </ThemeProvider>
  ),
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof ThemeProvider>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Choose a theme: the page switches, and the choice is saved for next time. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.ownerDocument.documentElement;

    await userEvent.click(canvas.getByRole('button', { name: 'dark' }));
    await expect(canvas.getAllByText('dark', { selector: 'span' }).length).toBe(
      2,
    );
    await expect(root.classList.contains('dark')).toBe(true);

    await userEvent.click(canvas.getByRole('button', { name: 'light' }));
    await expect(root.classList.contains('dark')).toBe(false);
    await expect(
      canvas
        .getByRole('button', { name: 'light' })
        .getAttribute('aria-pressed'),
    ).toBe('true');
  },
};
