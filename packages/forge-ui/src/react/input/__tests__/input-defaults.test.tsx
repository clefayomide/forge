import { render, screen } from '@testing-library/react';

import { Input } from '../input.tsx';

describe('input defaults', () => {
  it('renders a text input at size md with only the forge class', () => {
    render(<Input aria-label="Email" />);
    const input = screen.getByRole('textbox', { name: 'Email' });

    expect(input.tagName).toBe('INPUT');
    expect(input.className).toBe('forge-input');
    expect(input.dataset['size']).toBe('md');
    expect(input.hasAttribute('data-animation')).toBe(false);
    expect(input.hasAttribute('data-disabled')).toBe(false);
    expect(input.hasAttribute('data-invalid')).toBe(false);
  });

  it('spreads native input props onto the element', () => {
    render(
      <Input
        aria-label="Email"
        type="email"
        name="email"
        placeholder="you@example.com"
        autoComplete="email"
        required
      />,
    );
    const input = screen.getByRole<HTMLInputElement>('textbox');

    expect(input.type).toBe('email');
    expect(input.name).toBe('email');
    expect(input.placeholder).toBe('you@example.com');
    expect(input.autocomplete).toBe('email');
    expect(input.required).toBe(true);
  });

  it('rejects the native size attribute at compile time', () => {
    // @ts-expect-error `size` is Forge's size, not a width in characters.
    render(<Input aria-label="Email" size={20} />);

    expect(screen.getByRole('textbox')).toBeDefined();
  });
});
