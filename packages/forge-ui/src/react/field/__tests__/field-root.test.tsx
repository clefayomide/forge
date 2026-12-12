import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { Input } from '../../input/index.ts';

import { Field } from '../index.ts';

describe('field root', () => {
  it('renders a div with its forge class, and adds className as a string or function', () => {
    const { container, rerender } = render(<Field.Root className="wide" />);

    expect(container.firstElementChild?.tagName).toBe('DIV');
    expect(container.firstElementChild?.className).toBe('forge-field wide');

    rerender(
      <Field.Root
        disabled
        className={(state) => (state.disabled ? 'off' : 'on')}
      />,
    );

    expect(container.firstElementChild?.className).toBe('forge-field off');
  });

  it('forwards its ref', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<Field.Root ref={ref} />);

    expect(ref.current).toBe(container.firstElementChild);
  });

  it('disables the control and marks every part when disabled', () => {
    const { container } = render(
      <Field.Root disabled>
        <Field.Label>Email</Field.Label>
        <Input />
        <Field.Description>Work email.</Field.Description>
      </Field.Root>,
    );

    expect(screen.getByLabelText<HTMLInputElement>('Email').disabled).toBe(
      true,
    );
    expect(container.querySelectorAll('[data-disabled]')).toHaveLength(4);
  });
});
