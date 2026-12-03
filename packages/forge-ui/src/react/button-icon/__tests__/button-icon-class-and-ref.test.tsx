import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { CloseIcon } from '../../../icons/index.ts';

import { ButtonIcon } from '../button-icon.tsx';

describe('button icon class and ref', () => {
  it('adds a string className after the forge classes', () => {
    render(
      <ButtonIcon aria-label="Close" className="toolbar-close">
        <CloseIcon />
      </ButtonIcon>,
    );

    expect(screen.getByRole('button').className).toBe(
      'forge-button forge-button-icon toolbar-close',
    );
  });

  it('calls a className function with the button state', () => {
    render(
      <ButtonIcon
        aria-label="Close"
        disabled
        className={(state) => (state.disabled ? 'is-off' : 'is-on')}
      >
        <CloseIcon />
      </ButtonIcon>,
    );

    expect(screen.getByRole('button').className).toBe(
      'forge-button forge-button-icon is-off',
    );
  });

  it('forwards the ref to the button element', () => {
    const ref = createRef<HTMLElement>();
    render(
      <ButtonIcon aria-label="Close" ref={ref}>
        <CloseIcon />
      </ButtonIcon>,
    );

    expect(ref.current).toBe(screen.getByRole('button'));
  });
});
