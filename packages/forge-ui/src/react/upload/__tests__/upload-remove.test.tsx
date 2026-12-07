import { screen } from '@testing-library/react';
import { vi } from 'vitest';

import { chooseFiles, file, renderUpload } from './upload.mock.tsx';

describe('upload remove', () => {
  it('removes a file from the input with its chip, and reports the change', async () => {
    const onFilesChange = vi.fn();
    const onChange = vi.fn();
    const { user, input, chipNames } = renderUpload({
      multiple: true,
      onFilesChange,
      onChange,
    });
    const a = file('a.txt');
    const b = file('b.txt');
    chooseFiles(input(), [a, b]);

    await user.click(screen.getByRole('button', { name: 'Remove a.txt' }));

    expect(chipNames()).toEqual(['b.txt']);
    expect([...(input().files ?? [])]).toEqual([b]);
    expect(onFilesChange).toHaveBeenLastCalledWith([b]);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('shows a hidden file once a chip is removed', async () => {
    const { user, input, chipNames, root } = renderUpload({
      multiple: true,
      maxChips: 1,
    });
    chooseFiles(input(), [file('a.txt'), file('b.txt')]);

    await user.click(screen.getByRole('button', { name: 'Remove a.txt' }));

    expect(chipNames()).toEqual(['b.txt']);
    expect(root().querySelector('[data-more]')).toBeNull();
  });

  it('moves focus to the chip that takes its place, then the one before', async () => {
    const { user, input } = renderUpload({ multiple: true });
    chooseFiles(input(), [file('a.txt'), file('b.txt'), file('c.txt')]);

    screen.getByRole('button', { name: 'Remove b.txt' }).focus();
    await user.keyboard('{Enter}');

    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Remove c.txt' }),
    );

    await user.keyboard('{Enter}');

    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Remove a.txt' }),
    );
  });

  it('moves focus back to the input when the last file is removed', async () => {
    const { user, input, root } = renderUpload();
    chooseFiles(input(), file('a.txt'));

    screen.getByRole('button', { name: 'Remove a.txt' }).focus();
    await user.keyboard('{Enter}');

    expect(document.activeElement).toBe(input());
    expect(input().files).toHaveLength(0);
    expect(root().querySelector('.forge-upload-empty')).not.toBeNull();
  });

  it('keeps a chip when another file has the same name', async () => {
    const { user, input, chipNames } = renderUpload({ multiple: true });
    chooseFiles(input(), [file('a.txt'), new File(['a longer one'], 'a.txt')]);

    await user.click(
      screen.getAllByRole('button', { name: 'Remove a.txt' })[0] as HTMLElement,
    );

    expect(chipNames()).toEqual(['a.txt']);
  });
});
