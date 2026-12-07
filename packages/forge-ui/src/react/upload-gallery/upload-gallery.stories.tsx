import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { UPLOAD_ANIMATIONS } from '../../internal/file-selection/index.ts';
import { Flex } from '../flex/index.ts';
import { INPUT_SIZES } from '../input/constants.ts';

import { UploadGallery } from './upload-gallery.tsx';

const usage = `
Several images, such as product or listing photos: a grid of thumbnails, each with a remove button, and a tile that adds more. Drop images anywhere on it to add them too.

- **When to use:** product, listing or project photos.
- **Accessibility:** a native file input underneath is the control: it takes Tab and is named by its Label; the add tile only forwards clicks. Each thumbnail is named by its file, and its remove button says which file it removes.
- **Do** set \`maxFiles\` and \`maxSize\`; the add tile hides once \`maxFiles\` is reached.
- **Don't** use it for documents; use UploadDropzone.
`;

/**
 * PNGs drawn in theme colours, so the stories show real thumbnails without
 * hard-coded colours. Falls back to empty images where there's no canvas
 * (the play-function tests).
 */
async function imageFile(name: string, token: string): Promise<File> {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 160;
  const context = canvas.getContext('2d');
  const blob = await new Promise<Blob | null>((resolve) => {
    if (!context || typeof canvas.toBlob !== 'function') {
      resolve(null);
      return;
    }
    const styles = getComputedStyle(document.documentElement);
    context.fillStyle = styles.getPropertyValue('--forge-muted');
    context.fillRect(0, 0, 160, 160);
    context.fillStyle = styles.getPropertyValue(token);
    context.beginPath();
    context.moveTo(0, 160);
    context.lineTo(64, 72);
    context.lineTo(112, 128);
    context.lineTo(136, 104);
    context.lineTo(160, 160);
    context.fill();
    canvas.toBlob(resolve, 'image/png');
  });

  return new File([blob ?? name], name, { type: 'image/png' });
}

const TOKENS = ['--forge-primary', '--forge-ring', '--forge-destructive'];

/** Chooses images as a browser does, so the stories can show thumbnails. */
async function choose(
  canvasElement: HTMLElement,
  names: string[],
): Promise<void> {
  const images = await Promise.all(
    names.map((name, index) =>
      imageFile(name, TOKENS[index % TOKENS.length] ?? '--forge-primary'),
    ),
  );
  for (const input of canvasElement.querySelectorAll<HTMLInputElement>(
    '.forge-upload-input',
  )) {
    const list = new DataTransfer();
    for (const image of images) list.items.add(image);
    input.files = list.files;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

const meta = {
  title: 'Components/UploadGallery',
  component: UploadGallery,
  args: { 'aria-label': 'Listing photos' },
  argTypes: {
    size: { control: 'inline-radio', options: INPUT_SIZES },
    animation: { control: 'inline-radio', options: UPLOAD_ANIMATIONS },
    disabled: { control: 'boolean' },
    maxFiles: { control: 'number' },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof UploadGallery>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByLabelText('Listing photos'),
    ).toHaveProperty('multiple', true);
  },
};

/** Three images: thumbnails with remove buttons, and the add tile. */
export const WithImages: Story = {
  play: async ({ canvasElement }) => {
    await choose(canvasElement, ['front.png', 'kitchen.png', 'garden.png']);

    await expect(
      within(canvasElement).getByRole('button', { name: 'Remove front.png' }),
    ).toBeDefined();
  },
};

/** `maxFiles={3}`: the add tile hides once three images are chosen. */
export const Full: Story = {
  args: { maxFiles: 3 },
  play: async ({ canvasElement }) => {
    await choose(canvasElement, ['one.png', 'two.png', 'three.png']);

    await expect(
      canvasElement.querySelector('.forge-upload-gallery-add'),
    ).toBeNull();
  },
};

export const Small: Story = {
  args: { size: 'sm' },
  play: async ({ canvasElement }) => choose(canvasElement, ['a.png', 'b.png']),
};

export const Medium: Story = {
  args: { size: 'md' },
  play: async ({ canvasElement }) => choose(canvasElement, ['a.png', 'b.png']),
};

export const Large: Story = {
  args: { size: 'lg' },
  play: async ({ canvasElement }) => choose(canvasElement, ['a.png', 'b.png']),
};

/** The input is disabled and the gallery dimmed. */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByLabelText('Listing photos'),
    ).toBeDisabled();
  },
};

/** `aria-invalid` turns the add tile's border destructive. */
export const Invalid: Story = { args: { 'aria-invalid': true } };

/** The add tile and remove buttons translated with `labels`. */
export const TranslatedLabels: Story = {
  args: {
    'aria-label': 'Photos',
    labels: {
      add: 'Ajouter des images',
      remove: (name: string) => `Retirer ${name}`,
    },
  },
  play: async ({ canvasElement }) => {
    await choose(canvasElement, ['salon.png']);

    await expect(
      within(canvasElement).getByRole('button', { name: 'Retirer salon.png' }),
    ).toBeDefined();
  },
};

/** Each thumbnail's entrance: add images to each one to replay it. */
export const Animations: Story = {
  render: (args) => (
    <Flex direction="column" gap="md">
      {UPLOAD_ANIMATIONS.map((animation) => (
        <UploadGallery
          key={animation}
          {...args}
          aria-label={animation}
          animation={animation}
        />
      ))}
    </Flex>
  ),
  play: async ({ canvasElement }) => {
    await choose(canvasElement, ['a.png', 'b.png']);
    const roots = [...canvasElement.querySelectorAll('.forge-upload-gallery')];

    await expect(
      roots.map((root) => (root as HTMLElement).dataset['animation'] ?? 'none'),
    ).toEqual([...UPLOAD_ANIMATIONS]);
  },
};
