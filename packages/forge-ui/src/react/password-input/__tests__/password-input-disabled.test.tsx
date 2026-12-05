import { renderPasswordInput } from './password-input.mock.tsx';

describe('password input disabled', () => {
  it('lets the button toggle when enabled', async () => {
    const { user, input, toggle } = renderPasswordInput();

    await user.click(toggle());

    expect(input().type).toBe('text');
  });

  it('disables the input and the button together', async () => {
    const { user, input, toggle } = renderPasswordInput({ disabled: true });

    expect(input().disabled).toBe(true);
    expect(toggle().hasAttribute('disabled')).toBe(true);

    await user.click(toggle());

    expect(input().type).toBe('password');
  });
});
