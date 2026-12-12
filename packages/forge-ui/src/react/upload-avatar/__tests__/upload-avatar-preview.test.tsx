import { screen } from '@testing-library/react';
import { vi } from 'vitest';

import {
  chooseFiles,
  dropFiles,
  file,
  renderAvatar,
} from './upload-avatar.mock.tsx';

const png = (name: string) => file(name, 'image/png');

describe('upload avatar preview', () => {
  it('previews the chosen image, and offers Change and Remove', () => {
    const { input, image, trigger } = renderAvatar();

    chooseFiles(input(), png('me.png'));

    expect(image()?.src).toMatch(/^blob:/);
    expect(trigger().textContent).toBe('Change');
    expect(screen.getByRole('button', { name: 'Remove' })).toBeDefined();
  });

  it('replaces the image when another is chosen, and frees the old preview', () => {
    const revoke = vi.spyOn(URL, 'revokeObjectURL');
    const { input, image } = renderAvatar();
    chooseFiles(input(), png('one.png'));
    const first = image()?.src;

    chooseFiles(input(), png('two.png'));

    expect(image()?.src).not.toBe(first);
    expect(input().files).toHaveLength(1);
    expect(revoke).toHaveBeenCalledWith(first);
    revoke.mockRestore();
  });

  it('frees the preview on unmount', () => {
    const revoke = vi.spyOn(URL, 'revokeObjectURL');
    const { input, image, unmount } = renderAvatar();
    chooseFiles(input(), png('me.png'));
    const url = image()?.src;

    unmount();

    expect(revoke).toHaveBeenCalledWith(url);
    revoke.mockRestore();
  });

  it('removes the image and moves focus back to the input', async () => {
    const onFilesChange = vi.fn();
    const { user, input, image } = renderAvatar({ onFilesChange });
    chooseFiles(input(), png('me.png'));

    await user.click(screen.getByRole('button', { name: 'Remove' }));

    expect(image()).toBeNull();
    expect(input().files).toHaveLength(0);
    expect(onFilesChange).toHaveBeenLastCalledWith([]);
    expect(document.activeElement).toBe(input());
  });

  it('takes an image dropped on the preview', () => {
    const { preview, image } = renderAvatar();

    dropFiles(preview(), png('dropped.png'));

    expect(image()).not.toBeNull();
  });

  it('rejects a file that is not an image, or too large, and says why', () => {
    const onReject = vi.fn();
    const { input, preview, image, status } = renderAvatar({
      maxSize: 10,
      onReject,
    });
    const pdf = file('cv.pdf', 'application/pdf');

    dropFiles(preview(), pdf);

    expect(image()).toBeNull();
    expect(onReject).toHaveBeenCalledWith([{ file: pdf, reason: 'type' }]);
    expect(status()).toBe(
      "cv.pdf wasn't added: this file type isn't accepted.",
    );

    chooseFiles(input(), file('huge.png', 'image/png', 50));

    expect(onReject).toHaveBeenLastCalledWith([
      expect.objectContaining({ reason: 'size' }),
    ]);
  });

  it('opens the file chooser from the preview and the button', async () => {
    const { user, input, preview, trigger } = renderAvatar();
    const click = vi.spyOn(input(), 'click');

    await user.click(preview());
    await user.click(trigger());

    expect(click).toHaveBeenCalledTimes(2);
    expect(document.activeElement).toBe(input());
  });
});
