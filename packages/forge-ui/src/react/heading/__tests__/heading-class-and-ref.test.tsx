import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { Heading } from '../heading.tsx';

describe('heading class and ref', () => {
  it('adds a string className after the forge class', () => {
    render(<Heading className="page-title">Billing</Heading>);

    expect(screen.getByRole('heading').className).toBe(
      'forge-heading page-title',
    );
  });

  it('calls a className function with the heading state', () => {
    render(
      <Heading
        level={3}
        className={(state) => `is-h${state.level}-${state.size}`}
      >
        Billing
      </Heading>,
    );

    expect(screen.getByRole('heading').className).toBe(
      'forge-heading is-h3-md',
    );
  });

  it('forwards the ref to the heading element', () => {
    const ref = createRef<HTMLHeadingElement>();
    render(<Heading ref={ref}>Billing</Heading>);

    expect(ref.current).toBe(screen.getByRole('heading'));
  });
});
