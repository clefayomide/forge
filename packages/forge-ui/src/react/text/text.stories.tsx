import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, within } from 'storybook/test';

import { Button } from '../button/index.ts';
import { Flex } from '../flex/index.ts';
import { Heading } from '../heading/index.ts';

import { TEXT_ANIMATIONS, TEXT_SIZES, TEXT_TONES } from './constants.ts';
import { Text } from './text.tsx';

const usage = `
Body copy: a \`<p>\` by default, with a \`size\`, a \`tone\`, and optional \`tabular\` numbers or \`mono\` font.

- **When to use:** paragraphs, descriptions, hints, captions and numbers. Use \`Heading\` for titles.
- **Inline text:** pass \`render={<span />}\` for text inside a line, or another element such as \`<time />\`.
- **Accessibility:** \`muted\` meets text contrast on the background and card colours; don't use it for essential information on coloured fills.
- **Do** use \`tabular\` for numbers that sit in columns or change while you watch (totals, timers), and \`mono\` for code-like values (IDs, keys, file names).
- **Don't** use Text for headings by making it large; use \`Heading\`.
`;

const meta = {
  title: 'Components/Text',
  component: Text,
  args: {
    children:
      'Invoices are sent on the first day of each month. You can change the billing email at any time.',
  },
  argTypes: {
    size: { control: 'inline-radio', options: TEXT_SIZES },
    tone: { control: 'inline-radio', options: TEXT_TONES },
    tabular: { control: 'boolean' },
    mono: { control: 'boolean' },
    animation: { control: 'inline-radio', options: TEXT_ANIMATIONS },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const text = within(canvasElement).getByText(/^Invoices are sent/);

    await expect(text.tagName).toBe('P');
    await expect(text).toHaveAttribute('data-size', 'md');
  },
};

export const Muted: Story = { args: { tone: 'muted' } };

/** Every size in both tones. */
export const Matrix: Story = {
  render: (args) => (
    <Flex direction="column" gap="sm">
      {TEXT_SIZES.map((size) =>
        TEXT_TONES.map((tone) => (
          <Text key={`${size}-${tone}`} {...args} size={size} tone={tone}>
            {size}, {tone}: The quick brown fox jumps over the lazy dog.
          </Text>
        )),
      )}
    </Flex>
  ),
};

/** With `tabular`, digits share one width, so the amounts line up. */
export const Tabular: Story = {
  render: (args) => (
    <Flex gap="3xl">
      {[false, true].map((tabular) => (
        <Flex key={String(tabular)} direction="column" align="end" gap="2xs">
          <Text {...args} size="sm" tone="muted">
            {tabular ? 'tabular' : 'proportional'}
          </Text>
          {['1,111.11', '8,888.88', '1,204.00'].map((amount) => (
            <Text key={amount} {...args} tabular={tabular}>
              {amount}
            </Text>
          ))}
        </Flex>
      ))}
    </Flex>
  ),
  play: async ({ canvasElement }) => {
    const tabular = within(canvasElement)
      .getAllByText(/^\d/)
      .filter((el) => el.hasAttribute('data-tabular'));

    await expect(tabular).toHaveLength(3);
  },
};

/** `mono` sets code-like values in the monospace font; pair it with `render={<code />}` when the text is code. */
export const Mono: Story = {
  render: (args) => (
    <Flex direction="column" gap="2xs">
      <Text {...args} size="sm" tone="muted">
        API key
      </Text>
      <Text {...args} mono>
        pk_live_51HxQ2eKb8
      </Text>
      <Text {...args} tone="muted">
        Run{' '}
        <Text {...args} render={<code />} mono tone="default">
          pnpm nx build forge-ui
        </Text>{' '}
        to build the package.
      </Text>
    </Flex>
  ),
  play: async ({ canvasElement }) => {
    const command = within(canvasElement).getByText('pnpm nx build forge-ui');

    await expect(command.tagName).toBe('CODE');
    await expect(command).toHaveAttribute('data-mono');
  },
};

/** A heading with a muted description, and inline text through `render`. */
export const WithHeading: Story = {
  render: () => (
    <Flex direction="column" gap="2xs">
      <Heading level={2} size="md">
        Billing
      </Heading>
      <Text tone="muted">
        Your next invoice of{' '}
        <Text render={<span />} tabular tone="default">
          $1,204.00
        </Text>{' '}
        is due on 1 January.
      </Text>
    </Flex>
  ),
  play: async ({ canvasElement }) => {
    const amount = within(canvasElement).getByText('$1,204.00');

    await expect(amount.tagName).toBe('SPAN');
  },
};

/** Entrance motion plays once on mount; Replay remounts the text. Under reduced motion it fades in briefly, without movement or blur. */
export const Animations: Story = {
  render: function Render(args) {
    const [run, setRun] = useState(0);

    return (
      <Flex direction="column" gap="sm" align="start">
        <Button variant="outline" size="sm" onClick={() => setRun(run + 1)}>
          Replay
        </Button>
        {TEXT_ANIMATIONS.map((animation) => (
          <Text key={`${animation}-${run}`} {...args} animation={animation}>
            {animation}
          </Text>
        ))}
      </Flex>
    );
  },
  play: async ({ canvasElement }) => {
    const texts = [...canvasElement.querySelectorAll('.forge-text')];

    await expect(
      texts.map((t) => (t as HTMLElement).dataset['animation'] ?? 'none'),
    ).toEqual([...TEXT_ANIMATIONS]);
  },
};
