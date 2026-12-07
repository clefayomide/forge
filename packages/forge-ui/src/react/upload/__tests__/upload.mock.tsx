import { render, screen } from '@testing-library/react';
import type { RenderResult } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { UserEvent } from '@testing-library/user-event';
import type { ComponentProps } from 'react';

import { Upload } from '../upload.tsx';

/** Renders an Upload named "Attachments", and returns its parts. */
interface RenderedUpload extends RenderResult {
  user: UserEvent;
  input: () => HTMLInputElement;
  trigger: () => HTMLElement;
  root: () => HTMLElement;
  chipNames: () => string[];
}

export function renderUpload(
  props: Partial<ComponentProps<typeof Upload>> = {},
): RenderedUpload {
  const user = userEvent.setup();
  const result = render(<Upload aria-label="Attachments" {...props} />);
  const root = () =>
    result.container.querySelector<HTMLElement>('.forge-upload') as HTMLElement;

  return {
    ...result,
    user,
    input: () => screen.getByLabelText<HTMLInputElement>('Attachments'),
    trigger: () =>
      root().querySelector<HTMLElement>('.forge-upload-trigger') as HTMLElement,
    root,
    chipNames: () =>
      [...root().querySelectorAll('.forge-upload-chip-name')].map(
        (chip) => chip.textContent ?? '',
      ),
  };
}

export { chooseFiles, file } from '../../../../tooling/files/index.ts';
