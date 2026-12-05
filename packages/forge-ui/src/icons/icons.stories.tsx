import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { Flex } from '../react/flex/index.ts';
import { Grid } from '../react/grid/index.ts';
import { TEXT_SIZES } from '../react/text/constants.ts';
import { Text } from '../react/text/index.ts';

import * as icons from './index.ts';
import { isIconExport } from './is-icon-export.ts';

const usage = `
Every icon Forge uses, in one place. Components, stories and apps import them from \`@victorolorunfemi/forge-ui/icons\` instead of writing their own \`<svg>\`.

- **Size and colour:** icons are \`1em\` square and use \`currentColor\`, so they follow the surrounding font size and text colour. Pass \`width\`/\`height\` or a \`className\` to change them.
- **Accessibility:** decorative by default (\`aria-hidden\`). Give an icon \`aria-label\` only when it is the sole content conveying meaning; inside a labelled button, leave it decorative.
- **Server code:** icons use no hooks, so they render in server components.
`;

const allIcons = Object.entries(icons).filter(isIconExport);

const meta = {
  title: 'Foundations/Icons',
  component: icons.AddIcon,
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof icons.AddIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Every icon at the `lg` text size, with its import name. */
export const Gallery: Story = {
  render: () => (
    <Grid render={<ul />} columns="auto" gap="md">
      {allIcons.map(([name, Icon]) => (
        <Flex
          key={name}
          render={<li />}
          direction="column"
          align="center"
          gap="xs"
        >
          <Text render={<span />} size="lg">
            <Icon />
          </Text>
          <Text render={<code />} size="sm" mono>
            {name}
          </Text>
        </Flex>
      ))}
    </Grid>
  ),
  play: async ({ canvasElement }) => {
    const names = [...canvasElement.querySelectorAll('code')].map(
      (code) => code.textContent,
    );

    await expect(names).toEqual(allIcons.map(([name]) => name));
  },
};

/** Icons scale with the font size and take the text colour: each Text size, then muted. */
export const SizeAndColour: Story = {
  render: () => (
    <Flex align="center" gap="md">
      {TEXT_SIZES.map((size) => (
        <Text key={size} render={<span />} size={size}>
          <icons.AddIcon />
        </Text>
      ))}
      <Text render={<span />} size="lg" tone="muted">
        <icons.CloseIcon />
      </Text>
    </Flex>
  ),
};

/** A standalone icon that conveys meaning gets an accessible name. */
export const Labelled: Story = {
  args: { 'aria-label': 'Add' },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('img', { name: 'Add' }),
    ).toBeVisible();
  },
};
