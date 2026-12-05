import { INPUT_SIZES } from '../../input/constants.ts';

import { renderPasswordInput } from './password-input.mock.tsx';

describe('password input sizes', () => {
  it.each(INPUT_SIZES)('sizes the input and the wrapper %s', (size) => {
    const { input, container } = renderPasswordInput({ size });

    expect(input().dataset['size']).toBe(size);
    expect((container.firstElementChild as HTMLElement).dataset['size']).toBe(
      size,
    );
  });

  it('keeps the button at Button size sm, sized by the wrapper CSS', () => {
    const { toggle } = renderPasswordInput({ size: 'lg' });

    expect(toggle().dataset['size']).toBe('sm');
  });
});
