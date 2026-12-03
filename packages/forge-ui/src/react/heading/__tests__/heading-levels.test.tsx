import { render, screen } from '@testing-library/react';

import { HEADING_DEFAULT_SIZES, HEADING_LEVELS } from '../constants.ts';
import { Heading } from '../heading.tsx';
import type { HeadingProps } from '../types.ts';

describe('heading levels', () => {
  it.each(HEADING_LEVELS)(
    'level %i renders the matching element and default size',
    (level) => {
      render(<Heading level={level}>Title</Heading>);
      const heading = screen.getByRole('heading', { level });

      expect(heading.tagName).toBe(`H${level}`);
      expect(heading.dataset['size']).toBe(HEADING_DEFAULT_SIZES[level]);
    },
  );

  it('rejects a level outside 1 to 6 at compile time', () => {
    // @ts-expect-error 7 is not a heading level.
    const props: HeadingProps = { level: 7 };

    expect(props).toBeDefined();
  });
});
