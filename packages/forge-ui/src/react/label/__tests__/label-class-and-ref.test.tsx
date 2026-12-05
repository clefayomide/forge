import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { Label } from '../label.tsx';

describe('label class and ref', () => {
  it('adds a string className after the forge class', () => {
    render(
      <Label data-testid="label" className="required">
        Email
      </Label>,
    );

    expect(screen.getByTestId('label').className).toBe('forge-label required');
  });

  it('calls a className function with the label state', () => {
    render(
      <Label
        data-testid="label"
        disabled
        animation="fade-in"
        className={(state) =>
          `${state.disabled ? 'disabled' : 'enabled'}-${state.animation}`
        }
      >
        Email
      </Label>,
    );

    expect(screen.getByTestId('label').className).toBe(
      'forge-label disabled-fade-in',
    );
  });

  it('forwards the ref to the element', () => {
    const ref = createRef<HTMLLabelElement>();
    render(
      <Label data-testid="label" ref={ref}>
        Email
      </Label>,
    );

    expect(ref.current).toBe(screen.getByTestId('label'));
  });
});
