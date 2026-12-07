import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { UPLOAD_ANIMATIONS } from '../../internal/file-selection/index.ts';
import { Flex } from '../flex/index.ts';
import { INPUT_SIZES } from '../input/constants.ts';

import { UPLOAD_AVATAR_SHAPES } from './constants.ts';
import { UploadAvatar } from './upload-avatar.tsx';

const usage = `
One image, such as a profile photo or a logo: a round or square preview, a button to choose or change it, and one to remove it. Drop an image on the preview to choose it too.

- **When to use:** profile and account settings, a team or company logo.
- **Accessibility:** a native file input underneath is the control: it takes Tab and is named by its Label; the preview and the Change button only forward clicks. Remove is a real button; after it, focus returns to the input.
- **Do** set \`maxSize\`, and use \`shape="square"\` for logos.
- **Don't** use it for several images; use UploadGallery.
`;

/**
 * A PNG drawn in two theme colours, so the stories show a real preview
 * without hard-coded colours. Falls back to an empty image where there's no
 * canvas (the play-function tests).
 */
async function imageFile(name: string): Promise<File> {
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
    context.fillStyle = styles.getPropertyValue('--forge-accent');
    context.fillRect(0, 0, 160, 160);
    context.fillStyle = styles.getPropertyValue('--forge-primary');
    context.beginPath();
    context.arc(80, 64, 32, 0, Math.PI * 2);
    context.arc(80, 176, 64, 0, Math.PI * 2);
    context.fill();
    canvas.toBlob(resolve, 'image/png');
  });

  return new File([blob ?? name], name, { type: 'image/png' });
}

/** Chooses an image as a browser does, so the stories can show a preview. */
async function choose(canvasElement: HTMLElement, name: string): Promise<void> {
  const chosen = await imageFile(name);
  for (const input of canvasElement.querySelectorAll<HTMLInputElement>(
    '.forge-upload-input',
  )) {
    const list = new DataTransfer();
    list.items.add(chosen);
    input.files = list.files;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

const meta = {
  title: 'Components/UploadAvatar',
  component: UploadAvatar,
  args: { 'aria-label': 'Profile photo' },
  argTypes: {
    size: { control: 'inline-radio', options: INPUT_SIZES },
    shape: { control: 'inline-radio', options: UPLOAD_AVATAR_SHAPES },
    animation: { control: 'inline-radio', options: UPLOAD_ANIMATIONS },
    disabled: { control: 'boolean' },
  },
  parameters: { docs: { description: { component: usage } } },
} satisfies Meta<typeof UploadAvatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByLabelText('Profile photo'),
    ).toHaveProperty('accept', 'image/*');
  },
};

/** An image chosen: the preview, Change and Remove. */
export const WithImage: Story = {
  play: async ({ canvasElement }) => {
    await choose(canvasElement, 'me.png');

    await expect(
      within(canvasElement).getByRole('button', { name: 'Remove' }),
    ).toBeDefined();
  },
};

/** `shape="square"`, for logos. */
export const Square: Story = {
  args: { shape: 'square', 'aria-label': 'Company logo' },
  play: async ({ canvasElement }) => choose(canvasElement, 'logo.png'),
};

export const Small: Story = {
  args: { size: 'sm' },
  play: async ({ canvasElement }) => choose(canvasElement, 'me.png'),
};

export const Medium: Story = {
  args: { size: 'md' },
  play: async ({ canvasElement }) => choose(canvasElement, 'me.png'),
};

export const Large: Story = {
  args: { size: 'lg' },
  play: async ({ canvasElement }) => choose(canvasElement, 'me.png'),
};

/** The input and buttons are disabled; the row is dimmed. */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByLabelText('Profile photo'),
    ).toBeDisabled();
  },
};

/** `aria-invalid` turns the button's border destructive. */
export const Invalid: Story = { args: { 'aria-invalid': true } };

/** The buttons translated with `labels`. */
export const TranslatedLabels: Story = {
  args: {
    'aria-label': 'Photo de profil',
    labels: {
      choose: 'Téléverser une image',
      change: 'Changer',
      remove: 'Retirer',
    },
  },
  play: async ({ canvasElement }) => {
    await choose(canvasElement, 'moi.png');

    await expect(
      within(canvasElement).getByRole('button', { name: 'Retirer' }),
    ).toBeDefined();
  },
};

/** The image's entrance: choose an image in each one to replay it. */
export const Animations: Story = {
  render: (args) => (
    <Flex direction="column" gap="md">
      {UPLOAD_ANIMATIONS.map((animation) => (
        <UploadAvatar
          key={animation}
          {...args}
          aria-label={animation}
          animation={animation}
        />
      ))}
    </Flex>
  ),
  play: async ({ canvasElement }) => {
    await choose(canvasElement, 'me.png');
    const roots = [...canvasElement.querySelectorAll('.forge-upload-avatar')];

    await expect(
      roots.map((root) => (root as HTMLElement).dataset['animation'] ?? 'none'),
    ).toEqual([...UPLOAD_ANIMATIONS]);
  },
};
