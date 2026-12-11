import { render, screen } from '@testing-library/react';
import type { RenderResult } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { UserEvent } from '@testing-library/user-event';
import type { ComponentProps } from 'react';

import { UploadDropzone } from '../upload-dropzone.tsx';

/** Renders an UploadDropzone named "Documents", and returns its parts. */
interface RenderedDropzone extends RenderResult {
  user: UserEvent;
  input: () => HTMLInputElement;
  area: () => HTMLElement;
  root: () => HTMLElement;
  fileNames: () => string[];
  status: () => string;
}

export function renderDropzone(
  props: Partial<ComponentProps<typeof UploadDropzone>> = {},
): RenderedDropzone {
  const user = userEvent.setup();
  const result = render(<UploadDropzone aria-label="Documents" {...props} />);
  const root = () =>
    result.container.querySelector<HTMLElement>(
      '.forge-upload-dropzone',
    ) as HTMLElement;

  return {
    ...result,
    user,
    input: () => screen.getByLabelText<HTMLInputElement>('Documents'),
    area: () =>
      root().querySelector<HTMLElement>(
        '.forge-upload-dropzone-area',
      ) as HTMLElement,
    root,
    fileNames: () =>
      [...root().querySelectorAll('.forge-upload-dropzone-file-name')].map(
        (name) => name.textContent ?? '',
      ),
    status: () => root().querySelector('[role="status"]')?.textContent ?? '',
  };
}

export {
  chooseFiles,
  dragFilesOut,
  dragFilesOver,
  dropFiles,
  file,
} from '../../../../tooling/files/index.ts';
