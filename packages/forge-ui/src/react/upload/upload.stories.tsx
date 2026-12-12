import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { UPLOAD_ANIMATIONS } from '../../internal/file-selection/index.ts';
import { Flex } from '../flex/index.ts';
import { INPUT_SIZES } from '../input/constants.ts';

import { Upload } from './upload.tsx';

const usage = `
A compact file picker: a button that opens the file chooser, and the chosen files as chips you can remove one by one.

- **When to use:** attaching files in a dense form (a support ticket, an expense line). For larger areas use UploadDropzone, for one image UploadAvatar, for several images UploadGallery.
- **Multiple:** with \`multiple\`, each pick adds to the files; duplicates are skipped and \`maxFiles\` caps them.
- **Accessibility:** a native file input underneath is the control: it takes Tab, is named by its Label, and is announced as a file upload. The button only forwards clicks. Each chip's remove button is named "Remove <file name>"; focus moves to the next chip, or back to the input, when one is removed.
- **Do** give it a Label, and set \`accept\` to the types you take.
- **Don't** use it for drag and drop; use UploadDropzone.
`;

/** Chooses files as a browser does, so the stories can show chips. */
function choose(canvasElement: HTMLElement, names: string[]): void {
  for (const input of canvasElement.querySelectorAll<HTMLInputElement>(
    '.forge-upload-input',
  )) {
    const list = new DataTransfer();
    for (const name of names) list.items.add(new File([name], name));
    input.files = list.files;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

const meta = {
  title: 'Components/Upload',
  component: Upload,
  args: { 'aria-label': 'Attachments' },
  argTypes: {
    size: { control: 'inline-radio', options: INPUT_SIZES },
    animation: { control: 'inline-radio', options: UPLOAD_ANIMATIONS },
    multiple: { control: 'boolean' },
    disabled: { control: 'boolean' },
    maxChips: { control: 'number' },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof Upload>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByLabelText('Attachments')).toHaveProperty(
      'type',
      'file',
    );
    await expect(canvas.getByText('No file chosen')).toBeDefined();
  },
};

/** One file chosen: a chip with a remove button. */
export const WithFile: Story = {
  play: async ({ canvasElement }) => {
    choose(canvasElement, ['quarterly-report.pdf']);

    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Remove quarterly-report.pdf',
      }),
    ).toBeDefined();
  },
};

/** `multiple`: each pick adds to the files. Five files: three chips and "+2 more". */
export const Multiple: Story = {
  args: { multiple: true },
  play: async ({ canvasElement }) => {
    choose(canvasElement, [
      'receipt-january.png',
      'receipt-february.png',
      'receipt-march.png',
    ]);
    choose(canvasElement, ['receipt-april.png', 'receipt-may.png']);

    await expect(within(canvasElement).getByText('+2 more')).toBeDefined();
  },
};

/** `accept` and `maxSize` are checked; a rejected file is explained below. */
export const Rejected: Story = {
  args: { accept: '.pdf' },
  play: async ({ canvasElement }) => {
    choose(canvasElement, ['holiday.png']);

    await expect(within(canvasElement).getByRole('status').textContent).toBe(
      "holiday.png wasn't added: this file type isn't accepted.",
    );
  },
};

/** A long name is cut short; the full name is in its title. */
export const LongFileName: Story = {
  play: async ({ canvasElement }) => {
    choose(canvasElement, [
      'a-very-long-file-name-for-the-annual-financial-statement-2026.pdf',
    ]);
  },
};

export const Small: Story = {
  args: { size: 'sm' },
  play: async ({ canvasElement }) => choose(canvasElement, ['photo.jpg']),
};

export const Medium: Story = {
  args: { size: 'md' },
  play: async ({ canvasElement }) => choose(canvasElement, ['photo.jpg']),
};

export const Large: Story = {
  args: { size: 'lg' },
  play: async ({ canvasElement }) => choose(canvasElement, ['photo.jpg']),
};

/** The input and every button are disabled; the row is dimmed. */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByLabelText('Attachments'),
    ).toBeDisabled();
  },
};

/** `aria-invalid` turns the button's border destructive. */
export const Invalid: Story = { args: { 'aria-invalid': true } };

/** The button and chips translated with `labels`. */
export const TranslatedLabels: Story = {
  args: {
    'aria-label': 'Pièces jointes',
    multiple: true,
    maxChips: 1,
    labels: {
      choose: 'Choisir un fichier',
      chooseMultiple: 'Choisir des fichiers',
      empty: 'Aucun fichier choisi',
      remove: (name: string) => `Retirer ${name}`,
      more: (count: number) => `+${count} autres`,
    },
  },
  play: async ({ canvasElement }) => {
    choose(canvasElement, ['facture.pdf', 'devis.pdf']);

    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Retirer facture.pdf',
      }),
    ).toBeDefined();
  },
};

/** The chips' entrance: choose files in each row to replay it. */
export const Animations: Story = {
  args: { multiple: true },
  render: (args) => (
    <Flex direction="column" gap="md">
      {UPLOAD_ANIMATIONS.map((animation) => (
        <Upload
          key={animation}
          {...args}
          aria-label={animation}
          animation={animation}
        />
      ))}
    </Flex>
  ),
  play: async ({ canvasElement }) => {
    choose(canvasElement, ['one.txt', 'two.txt']);
    const rows = [...canvasElement.querySelectorAll('.forge-upload')];

    await expect(
      rows.map((row) => (row as HTMLElement).dataset['animation'] ?? 'none'),
    ).toEqual([...UPLOAD_ANIMATIONS]);
  },
};
