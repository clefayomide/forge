import { createRef } from 'react';

import { UPLOAD_ANIMATIONS } from '../../../internal/file-selection/index.ts';
import { INPUT_SIZES } from '../../input/constants.ts';

import { renderGallery } from './upload-gallery.mock.tsx';

describe('upload gallery class and ref', () => {
  it('puts className on the root, and the ref and other props on the input', () => {
    const ref = createRef<HTMLInputElement>();
    const { root, input } = renderGallery({
      className: 'listing',
      name: 'photos',
      ref,
    });

    expect(root().className).toBe(
      'forge-flex forge-upload-root forge-upload-gallery listing',
    );
    expect(input().name).toBe('photos');
    expect(ref.current).toBe(input());
  });

  it.each(INPUT_SIZES)('renders data-size="%s"', (size) => {
    const { root } = renderGallery({ size });

    expect(root().dataset['size']).toBe(size);
  });

  it.each(UPLOAD_ANIMATIONS.filter((a) => a !== 'none'))(
    'renders data-animation="%s"',
    (animation) => {
      const { root } = renderGallery({ animation });

      expect(root().dataset['animation']).toBe(animation);
    },
  );
});
