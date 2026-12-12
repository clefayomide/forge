import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { Field } from '../index.ts';

describe('field item', () => {
  it('renders a div row with its forge class and forwards its ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Field.Root>
        <Field.Item ref={ref} className="option" data-testid="item">
          <Field.Label>Email me</Field.Label>
        </Field.Item>
      </Field.Root>,
    );
    const item = screen.getByTestId('item');

    expect(item.tagName).toBe('DIV');
    expect(item.className).toBe('forge-field-item option');
    expect(ref.current).toBe(item);
  });

  it("shares the Field's disabled state", () => {
    render(
      <Field.Root disabled>
        <Field.Item data-testid="item" />
      </Field.Root>,
    );

    expect(screen.getByTestId('item').hasAttribute('data-disabled')).toBe(true);
  });
});
