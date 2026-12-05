import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

import { Label } from '../label.tsx';

// Each mousedown as it reaches the document, after React's handlers ran.
function recordMouseDowns() {
  const seen: { detail: number; prevented: boolean }[] = [];
  const listener = (event: MouseEvent) =>
    seen.push({ detail: event.detail, prevented: event.defaultPrevented });

  document.addEventListener('mousedown', listener);
  onTestFinished(() => document.removeEventListener('mousedown', listener));

  return seen;
}

describe('label double click', () => {
  it('stops the second press of a double click from selecting the text', async () => {
    const user = userEvent.setup();
    const seen = recordMouseDowns();
    render(<Label>Email</Label>);

    await user.dblClick(screen.getByText('Email'));

    expect(seen).toEqual([
      { detail: 1, prevented: false },
      { detail: 2, prevented: true },
    ]);
  });

  it('leaves a double click inside a wrapped control alone', async () => {
    const user = userEvent.setup();
    const seen = recordMouseDowns();
    render(
      <Label>
        Name <input defaultValue="Ada Lovelace" />
      </Label>,
    );

    await user.dblClick(screen.getByRole('textbox'));

    expect(seen.map((press) => press.prevented)).toEqual([false, false]);
  });

  it('still calls onMouseDown on every press', async () => {
    const user = userEvent.setup();
    const seen = recordMouseDowns();
    const onMouseDown = vi.fn();
    render(<Label onMouseDown={onMouseDown}>Email</Label>);

    await user.dblClick(screen.getByText('Email'));

    expect(onMouseDown).toHaveBeenCalledTimes(2);
    expect(seen[1]).toEqual({ detail: 2, prevented: true });
  });
});
