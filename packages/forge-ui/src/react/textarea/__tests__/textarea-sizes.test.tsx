import { INPUT_ANIMATIONS, INPUT_SIZES } from '../../input/constants.ts';

import { renderTextarea } from './textarea.mock.tsx';

describe('textarea sizes', () => {
  it.each(INPUT_SIZES)('renders data-size="%s"', (size) => {
    const { textarea } = renderTextarea({ size });

    expect(textarea().dataset['size']).toBe(size);
  });

  it.each(INPUT_ANIMATIONS.filter((a) => a !== 'none'))(
    'passes animation="%s" to Input',
    (animation) => {
      const { textarea } = renderTextarea({ animation });

      expect(textarea().dataset['animation']).toBe(animation);
    },
  );
});
