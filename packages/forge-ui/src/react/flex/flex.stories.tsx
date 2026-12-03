import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { SPACE_SIZES } from '../../internal/spacing/index.ts';
import { Button } from '../button/index.ts';

import { FLEX_ALIGNS, FLEX_DIRECTIONS, FLEX_JUSTIFIES } from './constants.ts';
import { Flex } from './flex.tsx';

const usage = `
Lays its children out in a row or a column, with a \`gap\` from the spacing scale. A \`<div>\` by default; pass \`render\` for a semantic element (\`<main />\`, \`<nav />\`, \`<ul />\`).

- **When to use:** toolbars, button groups, stacks of form fields, headers with a title and actions. Grid (coming next) handles two-dimensional layouts.
- **Gap:** a named size of the spacing scale, from \`2xs\` (0.25rem) to \`3xl\` (2rem); \`md\` is 1rem. Space children with \`gap\`, never with margins on the children.
- **Accessibility:** the \`-reverse\` directions change only what's on screen; screen readers and the Tab key still follow the source order. Use them only when both orders make sense.
- **Don't** add a Flex just to wrap one child.
`;

const items = (count: number) =>
  Array.from({ length: count }, (_, index) => (
    <Button key={index} variant="outline" size="sm">
      Item {index + 1}
    </Button>
  ));

const meta = {
  title: 'Components/Flex',
  component: Flex,
  args: { gap: 'xs', children: items(3) },
  argTypes: {
    direction: { control: 'select', options: FLEX_DIRECTIONS },
    gap: { control: 'select', options: SPACE_SIZES },
    align: { control: 'inline-radio', options: FLEX_ALIGNS },
    justify: { control: 'inline-radio', options: FLEX_JUSTIFIES },
    wrap: { control: 'boolean' },
    children: { control: false },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof Flex>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Row: Story = {
  play: async ({ canvasElement }) => {
    const flex = canvasElement.querySelector<HTMLElement>('.forge-flex');

    await expect(flex?.dataset['gap']).toBe('xs');
    await expect(within(canvasElement).getAllByRole('button')).toHaveLength(3);
  },
};

export const Column: Story = { args: { direction: 'column', align: 'start' } };

/** Every step of the spacing scale. */
export const Gaps: Story = {
  render: (args) => (
    <Flex direction="column" gap="md">
      {SPACE_SIZES.map((gap) => (
        <Flex key={gap} {...args} gap={gap} align="center">
          <Button variant="ghost" size="sm" tabIndex={-1}>
            gap={gap}
          </Button>
          {items(3)}
        </Flex>
      ))}
    </Flex>
  ),
};

/** Cross-axis alignment, with buttons of three heights. */
export const Align: Story = {
  render: (args) => (
    <Flex direction="column" gap="md">
      {FLEX_ALIGNS.map((align) => (
        <Flex key={align} {...args} align={align}>
          <Button size="sm">{align}</Button>
          <Button size="md" variant="outline">
            md
          </Button>
          <Button size="lg" variant="outline">
            lg
          </Button>
        </Flex>
      ))}
    </Flex>
  ),
};

/** Main-axis distribution across the full width. */
export const Justify: Story = {
  render: (args) => (
    <Flex direction="column" gap="md">
      {FLEX_JUSTIFIES.map((justify) => (
        <Flex key={justify} {...args} justify={justify}>
          <Button size="sm">{justify}</Button>
          {items(2)}
        </Flex>
      ))}
    </Flex>
  ),
};

/** `row-reverse` shows the children right to left; Tab still goes Item 1, 2, 3. */
export const RowReverse: Story = { args: { direction: 'row-reverse' } };

/** Children wrap onto more lines when they don't fit. */
export const Wrap: Story = { args: { wrap: true, children: items(24) } };

/** A semantic list: `render={<ul />}` keeps list semantics for screen readers. */
export const AsList: Story = {
  args: {
    render: <ul />,
    children: ['Billing', 'Members', 'Security'].map((label) => (
      <li key={label}>
        <Button variant="ghost" size="sm">
          {label}
        </Button>
      </li>
    )),
  },
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list');

    await expect(within(list).getAllByRole('listitem')).toHaveLength(3);
  },
};
