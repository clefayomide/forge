import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { UPLOAD_ANIMATIONS } from '../../internal/file-selection/index.ts';
import { Flex } from '../flex/index.ts';
import { INPUT_SIZES } from '../input/constants.ts';

import { UploadDropzone } from './upload-dropzone.tsx';

const usage = `
A drop area for files: drag files onto it, or click it to open the file chooser. The chosen files are listed under it with their size and a remove button.

- **When to use:** document uploads and imports (contracts, CSV files, statements), where people often drag files from their desktop.
- **Accessibility:** a native file input underneath is the control: it takes Tab, is named by its Label, and is described by \`description\`. The drop area only forwards clicks and drops. Rejected files are explained in a message screen readers announce.
- **Do** say what's accepted in \`description\`, and set \`accept\` and \`maxSize\` to match.
- **Don't** use it in a dense form row; use Upload.
`;

/** Chooses files as a browser does, so the stories can show them. */
function choose(canvasElement: HTMLElement, files: [string, number][]): void {
  for (const input of canvasElement.querySelectorAll<HTMLInputElement>(
    '.forge-upload-input',
  )) {
    const list = new DataTransfer();
    for (const [name, size] of files) {
      list.items.add(new File(['x'.repeat(size)], name));
    }
    input.files = list.files;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

const meta = {
  title: 'Components/UploadDropzone',
  component: UploadDropzone,
  args: { 'aria-label': 'Documents' },
  argTypes: {
    size: { control: 'inline-radio', options: INPUT_SIZES },
    animation: { control: 'inline-radio', options: UPLOAD_ANIMATIONS },
    multiple: { control: 'boolean' },
    disabled: { control: 'boolean' },
    description: { control: 'text' },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof UploadDropzone>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { description: 'PDF or CSV, up to 5 MB' },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByLabelText('Documents'),
    ).toHaveProperty('type', 'file');
  },
};

/** `multiple`: each pick or drop adds to the list. */
export const WithFiles: Story = {
  args: { multiple: true, description: 'PDF or CSV, up to 5 MB' },
  play: async ({ canvasElement }) => {
    choose(canvasElement, [
      ['q3-statement.pdf', 1_240_000],
      ['customers-export-2026-12.csv', 86_000],
    ]);

    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Remove q3-statement.pdf',
      }),
    ).toBeDefined();
  },
};

/** A file over `maxSize` isn't added; the message says why. */
export const Rejected: Story = {
  args: { maxSize: 1000, description: 'Up to 1 KB' },
  play: async ({ canvasElement }) => {
    choose(canvasElement, [['large-scan.pdf', 5000]]);

    await expect(within(canvasElement).getByRole('status').textContent).toBe(
      "large-scan.pdf wasn't added: it's too large.",
    );
  },
};

export const Small: Story = { args: { size: 'sm' } };

export const Medium: Story = { args: { size: 'md' } };

export const Large: Story = { args: { size: 'lg' } };

/** The input is disabled and the area dimmed. */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByLabelText('Documents'),
    ).toBeDisabled();
  },
};

/** `aria-invalid` turns the area's border destructive. */
export const Invalid: Story = { args: { 'aria-invalid': true } };

/** The prompt, list and messages translated with `labels`. */
export const TranslatedLabels: Story = {
  args: {
    'aria-label': 'Documents',
    multiple: true,
    labels: {
      promptMultiple: 'Déposez vos fichiers ici, ou cliquez pour parcourir',
      remove: (name: string) => `Retirer ${name}`,
    },
  },
  play: async ({ canvasElement }) => {
    choose(canvasElement, [['facture.pdf', 2000]]);

    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Retirer facture.pdf',
      }),
    ).toBeDefined();
  },
};

/** Each file's entrance: choose files in each one to replay it. */
export const Animations: Story = {
  args: { multiple: true },
  render: (args) => (
    <Flex direction="column" gap="md">
      {UPLOAD_ANIMATIONS.map((animation) => (
        <UploadDropzone
          key={animation}
          {...args}
          aria-label={animation}
          animation={animation}
        />
      ))}
    </Flex>
  ),
  play: async ({ canvasElement }) => {
    choose(canvasElement, [['report.pdf', 3000]]);
    const roots = [...canvasElement.querySelectorAll('.forge-upload-dropzone')];

    await expect(
      roots.map((root) => (root as HTMLElement).dataset['animation'] ?? 'none'),
    ).toEqual([...UPLOAD_ANIMATIONS]);
  },
};
