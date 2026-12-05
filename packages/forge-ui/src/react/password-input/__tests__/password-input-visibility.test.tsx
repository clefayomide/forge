import { renderPasswordInput } from './password-input.mock.tsx';

describe('password input visibility', () => {
  it('shows the password on click, then hides it again', async () => {
    const { user, input, toggle } = renderPasswordInput();

    await user.click(toggle());

    expect(input().type).toBe('text');
    expect(toggle().getAttribute('aria-pressed')).toBe('true');
    expect(
      toggle().querySelector('[data-icon]')?.getAttribute('data-icon'),
    ).toBe('Hide');

    await user.click(toggle());

    expect(input().type).toBe('password');
    expect(toggle().getAttribute('aria-pressed')).toBe('false');
  });

  it('keeps the name the same while shown, so only its pressed state changes', async () => {
    const { user, toggle } = renderPasswordInput();

    await user.click(toggle());

    expect(toggle().getAttribute('aria-label')).toBe('Show password');
  });

  it('keeps focus and the typed text in the input when pressed with a pointer', async () => {
    const { user, input, toggle } = renderPasswordInput();

    await user.click(input());
    await user.keyboard('hunter2');
    await user.click(toggle());

    expect(document.activeElement).toBe(input());

    await user.keyboard('2');

    expect(input().value).toBe('hunter22');
  });

  it('is reached with Tab after the input and toggled with Enter and Space', async () => {
    const { user, input, toggle } = renderPasswordInput();

    await user.tab();
    await user.tab();

    expect(document.activeElement).toBe(toggle());

    await user.keyboard('{Enter}');

    expect(input().type).toBe('text');

    await user.keyboard(' ');

    expect(input().type).toBe('password');
  });
});
