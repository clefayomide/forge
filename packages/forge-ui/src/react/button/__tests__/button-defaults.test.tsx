import { render, screen } from '@testing-library/react';

import { Button } from '../button.tsx';

describe('button defaults', () => {
  it('renders a native type="button" with the forge class and default attributes', () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });

    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveProperty('type', 'button');
    expect(button.className).toBe('forge-button');
    expect(button.dataset).toMatchObject({ variant: 'primary', size: 'md' });
    expect(button.hasAttribute('data-animation')).toBe(false);
    expect(button.hasAttribute('data-disabled')).toBe(false);
  });

  it('spreads other props onto the element', () => {
    render(
      <Button type="submit" aria-describedby="hint" data-testid="save">
        Save
      </Button>,
    );
    const button = screen.getByTestId('save');

    expect(button).toHaveProperty('type', 'submit');
    expect(button.getAttribute('aria-describedby')).toBe('hint');
  });
});
