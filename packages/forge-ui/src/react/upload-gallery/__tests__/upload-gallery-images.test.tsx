import { screen } from '@testing-library/react';
import { vi } from 'vitest';

import {
  chooseFiles,
  dragFilesOver,
  dropFiles,
  png,
  renderGallery,
} from './upload-gallery.mock.tsx';

describe('upload gallery images', () => {
  it('shows each image as a thumbnail named by its file, and adds each pick', () => {
    const onFilesChange = vi.fn();
    const { input, thumbnails, root } = renderGallery({ onFilesChange });

    chooseFiles(input(), [png('a.png'), png('b.png')]);
    chooseFiles(input(), png('c.png'));

    expect(thumbnails()).toEqual(['a.png', 'b.png', 'c.png']);
    expect(input().files).toHaveLength(3);
    expect(root().querySelector('img')?.src).toMatch(/^blob:/);
    expect(onFilesChange).toHaveBeenCalledTimes(2);
  });

  it('takes images dropped anywhere on it, and highlights it while dragging', () => {
    const { root, thumbnails } = renderGallery();

    expect(dragFilesOver(root(), png('a.png'))).toBe(true);
    expect(root().hasAttribute('data-dragging')).toBe(true);

    dropFiles(root(), [png('a.png'), png('b.png')]);

    expect(thumbnails()).toEqual(['a.png', 'b.png']);
    expect(root().hasAttribute('data-dragging')).toBe(false);
  });

  it('removes an image and moves focus to the next one', async () => {
    const { user, input, thumbnails } = renderGallery();
    chooseFiles(input(), [png('a.png'), png('b.png')]);

    await user.click(screen.getByRole('button', { name: 'Remove a.png' }));

    expect(thumbnails()).toEqual(['b.png']);
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Remove b.png' }),
    );
  });

  it('hides the add tile at maxFiles and rejects more', () => {
    const onReject = vi.fn();
    const { input, addTile, thumbnails, status } = renderGallery({
      maxFiles: 2,
      onReject,
    });

    chooseFiles(input(), [png('a.png'), png('b.png'), png('c.png')]);

    expect(thumbnails()).toEqual(['a.png', 'b.png']);
    expect(addTile()).toBeNull();
    expect(onReject).toHaveBeenCalledWith([
      expect.objectContaining({ reason: 'count' }),
    ]);
    expect(status()).toBe("c.png wasn't added: the file limit is reached.");
  });

  it('rejects files that are not images', () => {
    const { root, thumbnails } = renderGallery();

    dropFiles(root(), new File(['x'], 'notes.txt', { type: 'text/plain' }));

    expect(thumbnails()).toEqual([]);
  });

  it('opens the file chooser from the add tile', async () => {
    const { user, input, addTile } = renderGallery();
    const click = vi.spyOn(input(), 'click');

    await user.click(addTile() as HTMLElement);

    expect(click).toHaveBeenCalledTimes(1);
  });

  it("keeps a thumbnail's preview when others are added or removed, and frees a removed one", async () => {
    const revoke = vi.spyOn(URL, 'revokeObjectURL');
    const { user, input, root } = renderGallery();
    chooseFiles(input(), [png('a.png'), png('b.png')]);
    const srcOf = (name: string) =>
      root().querySelector<HTMLImageElement>(`img[alt="${name}"]`)?.src;
    const a = srcOf('a.png');
    const b = srcOf('b.png');

    chooseFiles(input(), png('c.png'));

    expect(srcOf('a.png')).toBe(a);

    await user.click(screen.getByRole('button', { name: 'Remove b.png' }));

    expect(srcOf('a.png')).toBe(a);
    expect(revoke).toHaveBeenCalledWith(b);
    expect(revoke).not.toHaveBeenCalledWith(a);
    revoke.mockRestore();
  });
});
