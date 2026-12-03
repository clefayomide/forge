import { render, screen } from '@testing-library/react';

import { Heading } from '../heading.tsx';

describe('heading defaults', () => {
  it('renders an h2 at size lg with the forge class', () => {
    render(<Heading>Billing</Heading>);
    const heading = screen.getByRole('heading', { name: 'Billing', level: 2 });

    expect(heading.tagName).toBe('H2');
    expect(heading.className).toBe('forge-heading');
    expect(heading.dataset['size']).toBe('lg');
    expect(heading.hasAttribute('data-level')).toBe(false);
    expect(heading.hasAttribute('data-animation')).toBe(false);
  });

  it('spreads other props onto the element', () => {
    render(
      <Heading id="billing" data-testid="title" aria-describedby="hint">
        Billing
      </Heading>,
    );
    const heading = screen.getByTestId('title');

    expect(heading.id).toBe('billing');
    expect(heading.getAttribute('aria-describedby')).toBe('hint');
  });
});
