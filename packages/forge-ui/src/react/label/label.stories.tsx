import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, within } from 'storybook/test';

import { Button } from '../button/index.ts';
import { Flex } from '../flex/index.ts';

import { LABEL_ANIMATIONS } from './constants.ts';
import { Label } from './label.tsx';

const usage = `
A caption for a form control: a \`<label>\`, tied to its control by \`htmlFor\` or by wrapping it.

- **When to use:** above or beside every input, textarea, select, checkbox and switch.
- **Accessibility:** the label is the control's accessible name, and clicking it focuses or toggles the control. Double-clicking it doesn't select its text.
- **Disabled:** \`disabled\` only dims the label; disable the control as well.
- **Do** give every control a visible label, even when a placeholder is present.
- **Don't** use Text with \`render={<label />}\`; use Label. Don't use Label for text that isn't tied to a control.
`;

const meta = {
  title: 'Components/Label',
  component: Label,
  args: { children: 'Email' },
  argTypes: {
    disabled: { control: 'boolean' },
    animation: { control: 'inline-radio', options: LABEL_ANIMATIONS },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof Label>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByText('Email');

    await expect(label.tagName).toBe('LABEL');
    await expect(label).not.toHaveAttribute('data-disabled');
  },
};

/** Dimmed to match a disabled control. The control needs `disabled` too. */
export const Disabled: Story = {
  args: { disabled: true, children: 'Workspace ID' },
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByText('Workspace ID');

    await expect(label).toHaveAttribute('data-disabled');
  },
};

/** Entrance motion plays once on mount; Replay remounts the labels. Under reduced motion they appear without movement. */
export const Animations: Story = {
  render: function Render(args) {
    const [run, setRun] = useState(0);

    return (
      <Flex direction="column" gap="sm" align="start">
        <Button variant="outline" size="sm" onClick={() => setRun(run + 1)}>
          Replay
        </Button>
        {LABEL_ANIMATIONS.map((animation) => (
          <Label key={`${animation}-${run}`} {...args} animation={animation}>
            {animation}
          </Label>
        ))}
      </Flex>
    );
  },
  play: async ({ canvasElement }) => {
    const labels = [...canvasElement.querySelectorAll('.forge-label')];

    await expect(
      labels.map((l) => (l as HTMLElement).dataset['animation'] ?? 'none'),
    ).toEqual([...LABEL_ANIMATIONS]);
  },
};
