import { render, screen } from '@testing-library/react';

import { Flex } from '../flex.tsx';

describe('flex defaults', () => {
  it('renders a plain flex row: a div with only the forge class', () => {
    render(<Flex data-testid="flex">Content</Flex>);
    const flex = screen.getByTestId('flex');

    expect(flex.tagName).toBe('DIV');
    expect(flex.className).toBe('forge-flex');
    expect(Object.keys(flex.dataset)).toEqual(['testid']);
  });

  it('spreads other props onto the element', () => {
    render(
      <Flex data-testid="flex" id="toolbar" aria-label="Formatting">
        Content
      </Flex>,
    );
    const flex = screen.getByTestId('flex');

    expect(flex.id).toBe('toolbar');
    expect(flex.getAttribute('aria-label')).toBe('Formatting');
  });
});
