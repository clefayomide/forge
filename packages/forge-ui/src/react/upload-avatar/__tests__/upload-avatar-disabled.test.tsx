import { vi } from 'vitest';

import { renderAvatar } from './upload-avatar.mock.tsx';

describe('upload avatar disabled', () => {
  it('disables the input and the button, and marks the root', () => {
    const { input, trigger, root } = renderAvatar({ disabled: true });

    expect(input().disabled).toBe(true);
    expect(trigger().hasAttribute('disabled')).toBe(true);
    expect(root().hasAttribute('data-disabled')).toBe(true);
  });

  it('does not open the file chooser from the preview while disabled', async () => {
    const { user, input, preview } = renderAvatar({ disabled: true });
    const click = vi.spyOn(input(), 'click');

    await user.click(preview());

    expect(click).not.toHaveBeenCalled();
  });
});
