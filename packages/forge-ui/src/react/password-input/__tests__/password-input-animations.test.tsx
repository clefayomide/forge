import { INPUT_ANIMATIONS } from '../../input/constants.ts';

import { renderPasswordInput } from './password-input.mock.tsx';

const animated = INPUT_ANIMATIONS.filter((a) => a !== 'none');

describe('password input animations', () => {
  it.each(animated)('passes animation="%s" to the input', (animation) => {
    const { input } = renderPasswordInput({ animation });

    expect(input().dataset['animation']).toBe(animation);
  });

  it('renders no data-animation by default', () => {
    const { input } = renderPasswordInput();

    expect(input().hasAttribute('data-animation')).toBe(false);
  });
});
