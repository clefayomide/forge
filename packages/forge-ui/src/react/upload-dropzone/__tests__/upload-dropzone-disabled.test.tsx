import { vi } from 'vitest';

import { renderDropzone } from './upload-dropzone.mock.tsx';

describe('upload dropzone disabled', () => {
  it('disables the input and marks the root', () => {
    const { input, root } = renderDropzone({ disabled: true });

    expect(input().disabled).toBe(true);
    expect(root().hasAttribute('data-disabled')).toBe(true);
  });

  it('does not open the file chooser from the area while disabled', async () => {
    const { user, input, area } = renderDropzone({ disabled: true });
    const click = vi.spyOn(input(), 'click');

    await user.click(area());

    expect(click).not.toHaveBeenCalled();
  });
});
