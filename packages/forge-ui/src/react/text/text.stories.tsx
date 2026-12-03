import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, within } from 'storybook/test';

import { Button } from '../button/index.ts';
import { Heading } from '../heading/index.ts';

import { TEXT_ANIMATIONS, TEXT_SIZES, TEXT_TONES } from './constants.ts';
import { Text } from './text.tsx';

const usage = `
Body copy: a \`<p>\` by default, with a \`size\`, a \`tone\` and optional \`tabular\` numbers.

- **When to use:** paragraphs, descriptions, hints, captions and numbers. Use \`Heading\` for titles.
- **Inline text:** pass \`render={<span />}\` for text inside a line, or another element such as \`<time />\`.
- **Accessibility:** \`muted\` meets text contrast on the background and card colours; don't use it for essential information on coloured fills.
- **Do** use \`tabular\` for numbers that sit in columns or change while you watch (totals, timers).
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
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      {TEXT_SIZES.map((size) =>
        TEXT_TONES.map((tone) => (
          <Text key={`${size}-${tone}`} {...args} size={size} tone={tone}>
            {size}, {tone}: The quick brown fox jumps over the lazy dog.
          </Text>
        )),
      )}
    </div>
  ),
};

/** With `tabular`, digits share one width, so the amounts line up. */
export const Tabular: Story = {
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'auto auto',
        gap: '0.25rem 2rem',
        justifyContent: 'start',
      }}
    >
      {[false, true].map((tabular) => (
        <div
          key={String(tabular)}
          style={{ display: 'grid', justifyItems: 'end' }}
        >
          <Text {...args} size="sm" tone="muted">
            {tabular ? 'tabular' : 'proportional'}
          </Text>
          {['1,111.11', '8,888.88', '1,204.00'].map((amount) => (
            <Text key={amount} {...args} tabular={tabular}>
              {amount}
            </Text>
          ))}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const tabular = within(canvasElement)
      .getAllByText(/^\d/)
      .filter((el) => el.hasAttribute('data-tabular'));

    await expect(tabular).toHaveLength(3);
  },
};

/** A heading with a muted description, and inline text through `render`. */
export const WithHeading: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '0.25rem', maxInlineSize: '32rem' }}>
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
    </div>
  ),
  play: async ({ canvasElement }) => {
    const amount = within(canvasElement).getByText('$1,204.00');

    await expect(amount.tagName).toBe('SPAN');
  },
};

/** Entrance motion plays once on mount; Replay remounts the text. Under reduced motion it appears without movement. */
export const Animations: Story = {
  render: function Render(args) {
    const [run, setRun] = useState(0);

    return (
      <div style={{ display: 'grid', gap: '0.75rem', justifyItems: 'start' }}>
        <Button variant="outline" size="sm" onClick={() => setRun(run + 1)}>
          Replay
        </Button>
        {TEXT_ANIMATIONS.map((animation) => (
          <Text key={`${animation}-${run}`} {...args} animation={animation}>
            {animation}
          </Text>
        ))}
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const texts = [...canvasElement.querySelectorAll('.forge-text')];

    await expect(
      texts.map((t) => (t as HTMLElement).dataset['animation'] ?? 'none'),
    ).toEqual([...TEXT_ANIMATIONS]);
  },
};
