import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { ButtonLink } from '../button-link.tsx';

describe('button link class and ref', () => {
  it('adds a string className after the forge classes', () => {
    render(
      <ButtonLink href="/" className="hero-cta">
        Start
      </ButtonLink>,
    );

    expect(screen.getByRole('link').className).toBe(
      'forge-button forge-button-link hero-cta',
    );
  });

  it('calls a className function with the link state', () => {
    render(
      <ButtonLink
        href="/"
        variant="outline"
        size="lg"
        className={(state) => `is-${state.variant}-${state.size}`}
      >
        Start
      </ButtonLink>,
    );

    expect(screen.getByRole('link').className).toBe(
      'forge-button forge-button-link is-outline-lg',
    );
  });

  it('forwards the ref to the anchor element', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <ButtonLink href="/" ref={ref}>
        Start
      </ButtonLink>,
    );

    expect(ref.current).toBe(screen.getByRole('link'));
  });
});
