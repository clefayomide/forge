import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { Button } from '../button.tsx';

describe('button className and ref', () => {
  it('appends a string className to the forge class', () => {
    render(<Button className="wide">Save</Button>);

    expect(screen.getByRole('button').className).toBe('forge-button wide');
  });

  it('calls a className function with the button state', () => {
    render(
      <Button disabled className={(state) => (state.disabled ? 'muted' : '')}>
        Save
      </Button>,
    );

    expect(screen.getByRole('button').className).toBe('forge-button muted');
  });

  it('forwards the ref to the rendered element', () => {
    const ref = createRef<HTMLElement>();
    render(<Button ref={ref}>Save</Button>);

    expect(ref.current).toBe(screen.getByRole('button'));
  });
});
