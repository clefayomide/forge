import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { Text } from '../text.tsx';

describe('text class and ref', () => {
  it('adds a string className after the forge class', () => {
    render(
      <Text data-testid="text" className="lead">
        Copy
      </Text>,
    );

    expect(screen.getByTestId('text').className).toBe('forge-text lead');
  });

  it('calls a className function with the text state', () => {
    render(
      <Text
        data-testid="text"
        size="sm"
        tone="muted"
        tabular
        mono
        className={(state) =>
          `${state.size}-${state.tone}-${state.tabular ? 'tabular' : 'proportional'}-${state.mono ? 'mono' : 'sans'}`
        }
      >
        42
      </Text>,
    );

    expect(screen.getByTestId('text').className).toBe(
      'forge-text sm-muted-tabular-mono',
    );
  });

  it('forwards the ref to the element', () => {
    const ref = createRef<HTMLParagraphElement>();
    render(
      <Text data-testid="text" ref={ref}>
        Copy
      </Text>,
    );

    expect(ref.current).toBe(screen.getByTestId('text'));
  });
});
