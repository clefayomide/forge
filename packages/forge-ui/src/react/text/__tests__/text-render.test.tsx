import { render, screen } from '@testing-library/react';

import { Text } from '../text.tsx';

describe('text render', () => {
  it('renders as another element and keeps the styling', () => {
    render(
      <Text>
        Total:{' '}
        <Text data-testid="amount" tabular render={<span />}>
          $1,204.00
        </Text>
      </Text>,
    );
    const amount = screen.getByTestId('amount');

    expect(amount.tagName).toBe('SPAN');
    expect(amount.className).toBe('forge-text');
    expect(amount.hasAttribute('data-tabular')).toBe(true);
  });

  it('passes the state to a render function', () => {
    render(
      <Text
        tone="muted"
        render={(props, state) => (
          <time {...props} dateTime="2026-12-03" data-tone-from={state.tone} />
        )}
      >
        3 December
      </Text>,
    );
    const time = screen.getByText('3 December');

    expect(time.tagName).toBe('TIME');
    expect(time.dataset['toneFrom']).toBe('muted');
  });
});
