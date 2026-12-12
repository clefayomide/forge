import { render, screen } from '@testing-library/react';
import type { RenderResult } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { UserEvent } from '@testing-library/user-event';
import type { ComponentProps } from 'react';

import { UploadAvatar } from '../upload-avatar.tsx';

/** Renders an UploadAvatar named "Photo", and returns its parts. */
interface RenderedAvatar extends RenderResult {
  user: UserEvent;
  input: () => HTMLInputElement;
  trigger: () => HTMLElement;
  preview: () => HTMLElement;
  image: () => HTMLImageElement | null;
  root: () => HTMLElement;
  status: () => string;
}

export function renderAvatar(
  props: Partial<ComponentProps<typeof UploadAvatar>> = {},
): RenderedAvatar {
  const user = userEvent.setup();
  const result = render(<UploadAvatar aria-label="Photo" {...props} />);
  const root = () =>
    result.container.querySelector<HTMLElement>(
      '.forge-upload-avatar',
    ) as HTMLElement;

  return {
    ...result,
    user,
    input: () => screen.getByLabelText<HTMLInputElement>('Photo'),
    trigger: () =>
      root().querySelector<HTMLElement>('.forge-upload-trigger') as HTMLElement,
    preview: () =>
      root().querySelector<HTMLElement>(
        '.forge-upload-avatar-preview',
      ) as HTMLElement,
    image: () => root().querySelector('img'),
    root,
    status: () => root().querySelector('[role="status"]')?.textContent ?? '',
  };
}

export {
  chooseFiles,
  dropFiles,
  file,
} from '../../../../tooling/files/index.ts';
