import { render, screen } from '@testing-library/react';

import { Label } from '../label.tsx';

describe('label disabled', () => {
  it('sets data-disabled only when disabled', () => {
    render(
      <>
        <Label data-testid="disabled" disabled>
          Name
        </Label>
        <Label data-testid="enabled">Email</Label>
      </>,
    );

    expect(screen.getByTestId('disabled').hasAttribute('data-disabled')).toBe(
      true,
    );
    expect(screen.getByTestId('enabled').hasAttribute('data-disabled')).toBe(
      false,
    );
  });

  it("adds no disabled attribute, which labels don't have", () => {
    render(
      <Label data-testid="label" disabled>
        Name
      </Label>,
    );

    expect(screen.getByTestId('label').hasAttribute('disabled')).toBe(false);
  });
});
