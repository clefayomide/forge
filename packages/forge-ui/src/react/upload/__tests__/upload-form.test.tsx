import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { vi } from 'vitest';

import { Button } from '../../button/index.ts';

import { Upload } from '../upload.tsx';
import { chooseFiles, file } from './upload.mock.tsx';

describe('upload form', () => {
  it('submits the chosen files under its name, without the removed ones', async () => {
    const user = userEvent.setup();
    let sent: File[] = [];
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          sent = new FormData(event.currentTarget).getAll('docs') as File[];
        }}
      >
        <Upload aria-label="Docs" name="docs" multiple />
        <Button type="submit">Send</Button>
      </form>,
    );
    const b = file('b.txt');
    chooseFiles(screen.getByLabelText('Docs'), [file('a.txt'), b]);
    await user.click(screen.getByRole('button', { name: 'Remove a.txt' }));

    await user.click(screen.getByRole('button', { name: 'Send' }));

    expect(sent.map((f) => f.name)).toEqual(['b.txt']);
  });

  it('clears the chips when the form is reset', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const onFilesChange = vi.fn();
    const { container } = render(
      <form>
        <Upload aria-label="Docs" onFilesChange={onFilesChange} />
        <Button type="reset">Reset</Button>
      </form>,
    );
    const input = screen.getByLabelText<HTMLInputElement>('Docs');
    chooseFiles(input, file('a.txt'));
    // Browsers empty a file input on reset; happy-dom doesn't, so do it as
    // the browser would, after the reset event.
    input.form?.addEventListener('reset', () => {
      queueMicrotask(() => {
        input.value = '';
      });
    });

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    act(() => {
      vi.runAllTimers();
    });

    expect(container.querySelector('.forge-upload-chip')).toBeNull();
    expect(onFilesChange).toHaveBeenLastCalledWith([]);
    vi.useRealTimers();
  });

  it('clears the chips after a reset that re-renders the parent', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const onFilesChange = vi.fn();
    function Form() {
      const [resets, setResets] = useState(0);

      return (
        <form onReset={() => setResets(resets + 1)} data-resets={resets}>
          <Upload aria-label="Docs" onFilesChange={onFilesChange} />
          <Button type="reset">Reset</Button>
        </form>
      );
    }
    const { container } = render(<Form />);
    const input = screen.getByLabelText<HTMLInputElement>('Docs');
    chooseFiles(input, file('a.txt'));
    // Browsers empty a file input on reset; happy-dom doesn't.
    input.form?.addEventListener('reset', () => {
      queueMicrotask(() => {
        input.value = '';
      });
    });

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    act(() => {
      vi.runAllTimers();
    });

    expect(container.querySelector('form')?.dataset['resets']).toBe('1');
    expect(container.querySelector('.forge-upload-chip')).toBeNull();
    expect(onFilesChange).toHaveBeenLastCalledWith([]);
    vi.useRealTimers();
  });

  it('is invalid while required and empty, and valid once a file is chosen', () => {
    render(<Upload aria-label="Docs" required />);
    const input = screen.getByLabelText<HTMLInputElement>('Docs');

    expect(input.checkValidity()).toBe(false);

    chooseFiles(input, file('a.txt'));

    expect(input.checkValidity()).toBe(true);
  });
});
