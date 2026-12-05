import { renderPasswordInput } from './password-input.mock.tsx';

describe('password input defaults', () => {
  it('renders a hidden password at size md with a show-password button', () => {
    const { input, toggle, container } = renderPasswordInput();

    expect(input().type).toBe('password');
    expect(input().className).toBe('forge-input');
    expect(input().dataset['size']).toBe('md');
    expect(toggle().getAttribute('aria-label')).toBe('Show password');
    expect(toggle().getAttribute('aria-pressed')).toBe('false');
    expect(toggle().getAttribute('aria-controls')).toBe(input().id);
    expect(toggle().getAttribute('type')).toBe('button');
    expect(
      toggle().querySelector('[data-icon]')?.getAttribute('data-icon'),
    ).toBe('Show');

    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.className).toBe('forge-flex forge-password-input');
    expect(wrapper.dataset['size']).toBe('md');
  });

  it('spreads other props onto the input, keeping a given id', () => {
    const { input, toggle } = renderPasswordInput({
      id: 'current-password',
      name: 'password',
      autoComplete: 'current-password',
      required: true,
    });

    expect(input().id).toBe('current-password');
    expect(input().name).toBe('password');
    expect(input().autocomplete).toBe('current-password');
    expect(input().required).toBe(true);
    expect(toggle().getAttribute('aria-controls')).toBe('current-password');
  });

  it('rejects a type at compile time', () => {
    // @ts-expect-error PasswordInput sets the type itself.
    const { input } = renderPasswordInput({ type: 'email' });

    expect(input().type).toBe('password');
  });
});
