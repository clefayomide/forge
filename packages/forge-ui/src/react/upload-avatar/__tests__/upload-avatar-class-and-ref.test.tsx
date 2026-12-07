import { createRef } from 'react';

import { UPLOAD_ANIMATIONS } from '../../../internal/file-selection/index.ts';
import { INPUT_SIZES } from '../../input/constants.ts';

import { renderAvatar } from './upload-avatar.mock.tsx';

describe('upload avatar class and ref', () => {
  it('puts className on the root, and the ref and other props on the input', () => {
    const ref = createRef<HTMLInputElement>();
    const { root, input } = renderAvatar({
      className: 'profile',
      name: 'avatar',
      ref,
    });

    expect(root().className).toBe(
      'forge-flex forge-upload-root forge-upload-avatar profile',
    );
    expect(input().name).toBe('avatar');
    expect(ref.current).toBe(input());
  });

  it.each(INPUT_SIZES)('sizes the root and the button %s', (size) => {
    const { root, trigger } = renderAvatar({ size });

    expect(root().dataset['size']).toBe(size);
    expect(trigger().dataset['size']).toBe(size);
  });

  it.each(UPLOAD_ANIMATIONS.filter((a) => a !== 'none'))(
    'renders data-animation="%s"',
    (animation) => {
      const { root } = renderAvatar({ animation });

      expect(root().dataset['animation']).toBe(animation);
    },
  );
});
