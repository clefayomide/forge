import { render, screen } from '@testing-library/react';
import type { RenderResult } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { UserEvent } from '@testing-library/user-event';
import type { ComponentProps } from 'react';

import { Textarea } from '../textarea.tsx';

/** Renders a Textarea named "Message", and returns it. */
interface RenderedTextarea extends RenderResult {
  user: UserEvent;
  textarea: () => HTMLTextAreaElement;
}

export function renderTextarea(
  props: Partial<ComponentProps<typeof Textarea>> = {},
): RenderedTextarea {
  const user = userEvent.setup();
  const result = render(<Textarea aria-label="Message" {...props} />);

  return {
    ...result,
    user,
    textarea: () => screen.getByRole<HTMLTextAreaElement>('textbox'),
  };
}
