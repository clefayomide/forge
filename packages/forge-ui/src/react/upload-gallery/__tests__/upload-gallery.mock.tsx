import { render, screen } from '@testing-library/react';
import type { RenderResult } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { UserEvent } from '@testing-library/user-event';
import type { ComponentProps } from 'react';

import { file } from '../../../../tooling/files/index.ts';

import { UploadGallery } from '../upload-gallery.tsx';

/** Renders an UploadGallery named "Photos", and returns its parts. */
interface RenderedGallery extends RenderResult {
  user: UserEvent;
  input: () => HTMLInputElement;
  addTile: () => HTMLElement | null;
  root: () => HTMLElement;
  thumbnails: () => string[];
  status: () => string;
}

export function renderGallery(
  props: Partial<ComponentProps<typeof UploadGallery>> = {},
): RenderedGallery {
  const user = userEvent.setup();
  const result = render(<UploadGallery aria-label="Photos" {...props} />);
  const root = () =>
    result.container.querySelector<HTMLElement>(
      '.forge-upload-gallery',
    ) as HTMLElement;

  return {
    ...result,
    user,
    input: () => screen.getByLabelText<HTMLInputElement>('Photos'),
    addTile: () =>
      root().querySelector<HTMLElement>('.forge-upload-gallery-add'),
    root,
    thumbnails: () =>
      [...root().querySelectorAll('img')].map((image) => image.alt),
    status: () => root().querySelector('[role="status"]')?.textContent ?? '',
  };
}

export const png = (name: string, size?: number): File =>
  file(name, 'image/png', size);

export {
  chooseFiles,
  dragFilesOver,
  dropFiles,
  file,
} from '../../../../tooling/files/index.ts';
