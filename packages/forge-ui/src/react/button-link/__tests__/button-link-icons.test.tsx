import { render, screen } from '@testing-library/react';

import { ExternalLinkIcon, NextIcon } from '../../../icons/index.ts';

import { ButtonLink } from '../button-link.tsx';

describe('button link icons', () => {
  it('renders startIcon before the label and marks the link', () => {
    render(
      <ButtonLink href="/next" startIcon={<NextIcon />}>
        Next
      </ButtonLink>,
    );
    const link = screen.getByRole('link', { name: 'Next' });

    expect(link.firstElementChild?.getAttribute('data-icon')).toBe('Next');
    expect(link.hasAttribute('data-start-icon')).toBe(true);
    expect(link.hasAttribute('data-end-icon')).toBe(false);
  });

  it('renders endIcon after the label with no wrapper element', () => {
    render(
      <ButtonLink href="https://example.com" endIcon={<ExternalLinkIcon />}>
        Docs
      </ButtonLink>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });

    expect([...link.childNodes].map((node) => node.nodeName)).toEqual([
      '#text',
      'svg',
    ]);
    expect(link.hasAttribute('data-end-icon')).toBe(true);
  });

  it('ignores empty icon values', () => {
    render(
      <ButtonLink href="/" startIcon={null} endIcon={false}>
        Home
      </ButtonLink>,
    );
    const link = screen.getByRole('link');

    expect(link.hasAttribute('data-start-icon')).toBe(false);
    expect(link.hasAttribute('data-end-icon')).toBe(false);
  });
});
