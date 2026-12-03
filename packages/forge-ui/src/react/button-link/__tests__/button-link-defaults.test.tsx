import { render, screen } from '@testing-library/react';

import { ButtonLink } from '../button-link.tsx';

describe('button link defaults', () => {
  it('renders a link with the button classes and default attributes', () => {
    render(<ButtonLink href="/pricing">See pricing</ButtonLink>);
    const link = screen.getByRole('link', { name: 'See pricing' });

    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('/pricing');
    expect(link.className).toBe('forge-button forge-button-link');
    expect(link.dataset).toMatchObject({ variant: 'primary', size: 'md' });
    expect(link.hasAttribute('data-animation')).toBe(false);
    expect(link.hasAttribute('data-start-icon')).toBe(false);
    expect(link.hasAttribute('data-end-icon')).toBe(false);
    expect(link.hasAttribute('role')).toBe(false);
  });

  it('spreads anchor attributes onto the element', () => {
    render(
      <ButtonLink
        href="https://example.com/docs"
        target="_blank"
        rel="noreferrer"
        download="guide.pdf"
      >
        Docs
      </ButtonLink>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });

    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noreferrer');
    expect(link.getAttribute('download')).toBe('guide.pdf');
  });
});
