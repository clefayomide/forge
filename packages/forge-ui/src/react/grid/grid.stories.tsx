import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { SPACE_SIZES } from '../../internal/spacing/index.ts';
import { Button } from '../button/index.ts';
import { Flex } from '../flex/index.ts';

import { GRID_ALIGNS, GRID_COLUMNS, GRID_JUSTIFIES } from './constants.ts';
import { Grid } from './grid.tsx';

const usage = `
Lays its children out in equal-width columns, with a \`gap\` from the spacing scale. A \`<div>\` by default; pass \`render\` for a semantic element (\`<main />\`, \`<section />\`, \`<ul />\`).

- **When to use:** card grids, galleries, form fields in columns, dashboards. Flex handles a single row or column.
- **Columns:** \`1\` to \`12\` equal columns, or \`auto\` to fit as many columns as the width allows (each at least \`--forge-grid-min-column-width\`, 15rem), so the grid reflows on narrow screens without breakpoints.
- **Gap:** a named size of the spacing scale, from \`2xs\` (0.25rem) to \`3xl\` (2rem); \`md\` is 1rem. It spaces rows and columns alike.
- **Accessibility:** the visual order is the source order, row by row, so reading and Tab order match what's on screen.
`;

const items = (count: number) =>
  Array.from({ length: count }, (_, index) => (
    <Button key={index} variant="outline" size="sm">
      Item {index + 1}
    </Button>
  ));

const meta = {
  title: 'Components/Grid',
  component: Grid,
  args: { columns: 3, gap: 'xs', children: items(6) },
  argTypes: {
    columns: { control: 'select', options: GRID_COLUMNS },
    gap: { control: 'select', options: SPACE_SIZES },
    align: { control: 'inline-radio', options: GRID_ALIGNS },
    justify: { control: 'inline-radio', options: GRID_JUSTIFIES },
    children: { control: false },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof Grid>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Columns: Story = {
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector<HTMLElement>('.forge-grid');

    await expect(grid?.dataset['columns']).toBe('3');
    await expect(within(canvasElement).getAllByRole('button')).toHaveLength(6);
  },
};

/** Every column count from 1 to 12, each with one item per column. */
export const ColumnCounts: Story = {
  render: (args) => (
    <Flex direction="column" gap="md">
      {GRID_COLUMNS.filter((columns) => columns !== 'auto').map((columns) => (
        <Grid key={columns} {...args} columns={columns}>
          {items(columns)}
        </Grid>
      ))}
    </Flex>
  ),
};

/** Resize the canvas: columns stay at least 15rem wide and reflow. */
export const Auto: Story = { args: { columns: 'auto', children: items(8) } };

/** Every step of the spacing scale, between rows and columns alike. */
export const Gaps: Story = {
  render: (args) => (
    <Flex direction="column" gap="xl">
      {SPACE_SIZES.map((gap) => (
        <Flex key={gap} direction="column" gap="xs">
          <Button variant="ghost" size="sm" tabIndex={-1}>
            gap={gap}
          </Button>
          <Grid {...args} gap={gap} />
        </Flex>
      ))}
    </Flex>
  ),
};

/** Alignment inside each cell, with buttons of three heights. */
export const Align: Story = {
  render: (args) => (
    <Flex direction="column" gap="md">
      {GRID_ALIGNS.map((align) => (
        <Grid key={align} {...args} align={align}>
          <Button size="sm">{align}</Button>
          <Button size="md" variant="outline">
            md
          </Button>
          <Button size="lg" variant="outline">
            lg
          </Button>
        </Grid>
      ))}
    </Flex>
  ),
};

/** Horizontal alignment inside each cell; `stretch` fills the column. */
export const Justify: Story = {
  render: (args) => (
    <Flex direction="column" gap="md">
      {GRID_JUSTIFIES.map((justify) => (
        <Grid key={justify} {...args} justify={justify}>
          <Button size="sm">{justify}</Button>
          {items(2)}
        </Grid>
      ))}
    </Flex>
  ),
};

/** A semantic list: `render={<ul />}` keeps list semantics for screen readers. */
export const AsList: Story = {
  args: {
    columns: 'auto',
    render: <ul />,
    children: ['Starter', 'Pro', 'Team', 'Enterprise'].map((label) => (
      <li key={label}>
        <Button variant="outline">{label}</Button>
      </li>
    )),
  },
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list');

    await expect(within(list).getAllByRole('listitem')).toHaveLength(4);
  },
};
