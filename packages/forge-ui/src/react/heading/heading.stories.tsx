import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, within } from 'storybook/test';

import { Button } from '../button/index.ts';
import { Flex } from '../flex/index.ts';
import { Grid } from '../grid/index.ts';

import {
  HEADING_ANIMATIONS,
  HEADING_LEVELS,
  HEADING_SIZES,
} from './constants.ts';
import { Heading } from './heading.tsx';

const usage = `
A section heading, \`<h1>\` to \`<h6>\`. \`level\` sets the element and the document outline; \`size\` sets how big it looks, so the two can differ.

- **When to use:** titles of pages, sections, cards and dialogs. Not for body copy or form labels.
- **Accessibility:** one level 1 per page, and no skipped levels (a 2 is followed by a 3, not a 4). If a heading should look smaller, lower its \`size\`, never its \`level\`.
- **Do** keep headings short; long ones wrap with balanced lines.
- **Don't** use a heading only to make text bold or large.
`;

const meta = {
  title: 'Components/Heading',
  component: Heading,
  args: { children: 'Billing and invoices' },
  argTypes: {
    level: { control: 'inline-radio', options: HEADING_LEVELS },
    size: { control: 'inline-radio', options: HEADING_SIZES },
    animation: { control: 'inline-radio', options: HEADING_ANIMATIONS },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof Heading>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const heading = within(canvasElement).getByRole('heading', { level: 2 });

    await expect(heading).toHaveAttribute('data-size', 'lg');
  },
};

/** Each level at its default size. */
export const Levels: Story = {
  render: (args) => (
    <Flex direction="column" gap="sm">
      {HEADING_LEVELS.map((level) => (
        <Heading key={level} {...args} level={level}>
          Level {level}
        </Heading>
      ))}
    </Flex>
  ),
  play: async ({ canvasElement }) => {
    const headings = within(canvasElement).getAllByRole('heading');

    await expect(headings.map((h) => h.tagName)).toEqual(
      HEADING_LEVELS.map((level) => `H${level}`),
    );
  },
};

/** Every size, all level 2: the size changes the look, not the outline. */
export const Sizes: Story = {
  render: (args) => (
    <Flex direction="column" gap="sm">
      {HEADING_SIZES.map((size) => (
        <Heading key={size} {...args} level={2} size={size}>
          Size {size}
        </Heading>
      ))}
    </Flex>
  ),
};

/** A long heading in a half-width column wraps with balanced lines. */
export const LongTitle: Story = {
  args: {
    level: 1,
    children:
      'Everything you need to manage billing, invoices and payment methods',
  },
  render: (args) => (
    <Grid columns={2}>
      <Heading {...args} />
    </Grid>
  ),
};

/** Entrance motion plays once on mount; Replay remounts the headings. Under reduced motion they fade in briefly, without movement or blur. */
export const Animations: Story = {
  render: function Render(args) {
    const [run, setRun] = useState(0);

    return (
      <Flex direction="column" gap="sm" align="start">
        <Button variant="outline" size="sm" onClick={() => setRun(run + 1)}>
          Replay
        </Button>
        {HEADING_ANIMATIONS.map((animation) => (
          <Heading
            key={`${animation}-${run}`}
            {...args}
            level={3}
            animation={animation}
          >
            {animation}
          </Heading>
        ))}
      </Flex>
    );
  },
  play: async ({ canvasElement }) => {
    const headings = within(canvasElement).getAllByRole('heading');

    await expect(headings.map((h) => h.dataset['animation'] ?? 'none')).toEqual(
      [...HEADING_ANIMATIONS],
    );
  },
};
