import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { Input } from '../input.tsx';

describe('input class and ref', () => {
  it('adds a string className after the forge class', () => {
    render(<Input aria-label="Email" className="wide" />);

    expect(screen.getByRole('textbox').className).toBe('forge-input wide');
  });

  it('calls a className function with the input state', () => {
    render(
      <Input
        aria-label="Email"
        disabled
        className={(state) => (state.disabled ? 'is-disabled' : 'is-enabled')}
      />,
    );

    expect(screen.getByRole('textbox').className).toBe(
      'forge-input is-disabled',
    );
  });

  it('forwards the ref to the input element', () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input aria-label="Email" ref={ref} />);

    expect(ref.current).toBe(screen.getByRole('textbox'));
    expect(ref.current?.value).toBe('');
  });
});
