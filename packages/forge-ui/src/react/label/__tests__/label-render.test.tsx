import { render, screen } from '@testing-library/react';

import { Flex } from '../../flex/index.ts';

import { Label } from '../label.tsx';

describe('label render', () => {
  it('renders as another element that names a group', () => {
    render(
      <Flex role="radiogroup" aria-labelledby="plan-label">
        <Label id="plan-label" render={<span />}>
          Plan
        </Label>
      </Flex>,
    );
    const label = screen.getByText('Plan');

    expect(label.tagName).toBe('SPAN');
    expect(label.className).toBe('forge-label');
    expect(screen.getByRole('radiogroup', { name: 'Plan' })).toBeDefined();
  });

  it('passes the state to a render function', () => {
    render(
      <Label
        disabled
        render={(props, state) => (
          <label {...props} data-disabled-from={String(state.disabled)} />
        )}
      >
        Name
      </Label>,
    );

    expect(screen.getByText('Name').dataset['disabledFrom']).toBe('true');
  });
});
