import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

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

/** Every icon at text size, with its import name. */
export const Gallery: Story = {
  render: () => (
    <ul
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(8rem, 1fr))',
        gap: '1rem',
        padding: 0,
        listStyle: 'none',
      }}
    >
      {allIcons.map(([name, Icon]) => (
        <li
          key={name}
          style={{ display: 'grid', justifyItems: 'center', gap: '0.5rem' }}
        >
          <Icon style={{ fontSize: '1.5rem' }} />
          <code>{name}</code>
        </li>
      ))}
    </ul>
  ),
  play: async ({ canvasElement }) => {
    const names = [...canvasElement.querySelectorAll('code')].map(
      (code) => code.textContent,
    );

    await expect(names).toEqual(allIcons.map(([name]) => name));
  },
};

/** Icons scale with font size and take the text colour. */
export const SizeAndColour: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      {['0.875rem', '1rem', '1.5rem', '2rem'].map((fontSize) => (
        <icons.AddIcon key={fontSize} style={{ fontSize }} />
      ))}
      <span style={{ color: 'var(--forge-destructive)', fontSize: '1.5rem' }}>
        <icons.CloseIcon />
      </span>
    </div>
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
