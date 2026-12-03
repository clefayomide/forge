import { render, screen } from '@testing-library/react';

import { TEXT_SIZES, TEXT_TONES } from '../constants.ts';
import { Text } from '../text.tsx';

describe('text variants', () => {
  it.each(TEXT_SIZES)('sets data-size="%s"', (size) => {
    render(
      <Text data-testid="text" size={size}>
        Copy
      </Text>,
    );

    expect(screen.getByTestId('text').dataset['size']).toBe(size);
  });

  it.each(TEXT_TONES)('sets data-tone="%s"', (tone) => {
    render(
      <Text data-testid="text" tone={tone}>
        Copy
      </Text>,
    );

    expect(screen.getByTestId('text').dataset['tone']).toBe(tone);
  });

  it('sets data-tabular only when tabular', () => {
    render(
      <>
        <Text data-testid="tabular" tabular>
          1,204
        </Text>
        <Text data-testid="proportional">1,204</Text>
      </>,
    );

    expect(screen.getByTestId('tabular').hasAttribute('data-tabular')).toBe(
      true,
    );
    expect(
      screen.getByTestId('proportional').hasAttribute('data-tabular'),
    ).toBe(false);
  });

  it('sets data-mono only when mono', () => {
    render(
      <>
        <Text data-testid="mono" mono>
          pk_live_51H
        </Text>
        <Text data-testid="sans">pk_live_51H</Text>
      </>,
    );

    expect(screen.getByTestId('mono').hasAttribute('data-mono')).toBe(true);
    expect(screen.getByTestId('sans').hasAttribute('data-mono')).toBe(false);
  });
});
