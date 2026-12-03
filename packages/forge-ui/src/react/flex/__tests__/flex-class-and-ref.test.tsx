import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { Flex } from '../flex.tsx';

describe('flex class and ref', () => {
  it('adds a string className after the forge class', () => {
    render(
      <Flex data-testid="flex" className="toolbar">
        Content
      </Flex>,
    );

    expect(screen.getByTestId('flex').className).toBe('forge-flex toolbar');
  });

  it('calls a className function with the flex state', () => {
    render(
      <Flex
        data-testid="flex"
        direction="column"
        gap="md"
        className={(state) => `${state.direction}-${state.gap}`}
      >
        Content
      </Flex>,
    );

    expect(screen.getByTestId('flex').className).toBe('forge-flex column-md');
  });

  it('forwards the ref to the element', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Flex data-testid="flex" ref={ref}>
        Content
      </Flex>,
    );

    expect(ref.current).toBe(screen.getByTestId('flex'));
  });
});
