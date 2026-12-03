import { render, screen } from '@testing-library/react';

import { SPACE_SIZES } from '../../../internal/spacing/index.ts';

import { FLEX_ALIGNS, FLEX_DIRECTIONS, FLEX_JUSTIFIES } from '../constants.ts';
import { Flex } from '../flex.tsx';

const nonDefault = <T,>(values: readonly T[], fallback: T) =>
  values.filter((value) => value !== fallback);

describe('flex layout', () => {
  it.each(nonDefault(FLEX_DIRECTIONS, 'row'))(
    'sets data-direction="%s"',
    (direction) => {
      render(
        <Flex data-testid="flex" direction={direction}>
          Content
        </Flex>,
      );

      expect(screen.getByTestId('flex').dataset['direction']).toBe(direction);
    },
  );

  it.each(nonDefault(SPACE_SIZES, 'none'))('sets data-gap="%s"', (gap) => {
    render(
      <Flex data-testid="flex" gap={gap}>
        Content
      </Flex>,
    );

    expect(screen.getByTestId('flex').dataset['gap']).toBe(gap);
  });

  it.each(nonDefault(FLEX_ALIGNS, 'stretch'))(
    'sets data-align="%s"',
    (align) => {
      render(
        <Flex data-testid="flex" align={align}>
          Content
        </Flex>,
      );

      expect(screen.getByTestId('flex').dataset['align']).toBe(align);
    },
  );

  it.each(nonDefault(FLEX_JUSTIFIES, 'start'))(
    'sets data-justify="%s"',
    (justify) => {
      render(
        <Flex data-testid="flex" justify={justify}>
          Content
        </Flex>,
      );

      expect(screen.getByTestId('flex').dataset['justify']).toBe(justify);
    },
  );

  it('sets data-wrap only when wrapping', () => {
    render(
      <>
        <Flex data-testid="wrap" wrap>
          Content
        </Flex>
        <Flex data-testid="nowrap">Content</Flex>
      </>,
    );

    expect(screen.getByTestId('wrap').hasAttribute('data-wrap')).toBe(true);
    expect(screen.getByTestId('nowrap').hasAttribute('data-wrap')).toBe(false);
  });

  it('leaves default values off the element', () => {
    render(
      <Flex
        data-testid="flex"
        direction="row"
        gap="none"
        align="stretch"
        justify="start"
        wrap={false}
      >
        Content
      </Flex>,
    );

    expect(Object.keys(screen.getByTestId('flex').dataset)).toEqual(['testid']);
  });

  it('rejects a gap off the spacing scale at compile time', () => {
    // @ts-expect-error 'huge' is not a size of the spacing scale.
    render(<Flex gap="huge">Content</Flex>);

    expect(screen.getByText('Content')).toBeDefined();
  });
});
