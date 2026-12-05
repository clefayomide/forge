import { render, screen } from '@testing-library/react';

import { Label } from '../label.tsx';

describe('label defaults', () => {
  it('renders a label with only the forge class', () => {
    render(<Label data-testid="label">Email</Label>);
    const label = screen.getByTestId('label');

    expect(label.tagName).toBe('LABEL');
    expect(label.textContent).toBe('Email');
    expect(label.className).toBe('forge-label');
    expect(label.hasAttribute('data-disabled')).toBe(false);
    expect(label.hasAttribute('data-animation')).toBe(false);
  });

  it('spreads other props onto the element', () => {
    render(
      <Label data-testid="label" id="email-label" htmlFor="email" title="Hint">
        Email
      </Label>,
    );
    const label = screen.getByTestId('label');

    expect(label.id).toBe('email-label');
    expect(label.getAttribute('for')).toBe('email');
    expect(label.title).toBe('Hint');
  });
});
