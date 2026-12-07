import { vi } from 'vitest';

import { dragFilesOver, png, renderGallery } from './upload-gallery.mock.tsx';

describe('upload gallery disabled', () => {
  it('disables the input, marks the root and ignores drags', () => {
    const { input, root } = renderGallery({ disabled: true });

    expect(input().disabled).toBe(true);
    expect(root().hasAttribute('data-disabled')).toBe(true);
    expect(dragFilesOver(root(), png('a.png'))).toBe(false);
  });

  it('does not open the file chooser from the add tile while disabled', async () => {
    const { user, input, addTile } = renderGallery({ disabled: true });
    const click = vi.spyOn(input(), 'click');

    await user.click(addTile() as HTMLElement);

    expect(click).not.toHaveBeenCalled();
  });
});
