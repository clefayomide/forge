import { UPLOAD_ANIMATIONS } from '../../../internal/file-selection/index.ts';
import { INPUT_SIZES } from '../../input/constants.ts';

import { renderDropzone } from './upload-dropzone.mock.tsx';

describe('upload dropzone sizes', () => {
  it.each(INPUT_SIZES)('renders data-size="%s"', (size) => {
    const { root } = renderDropzone({ size });

    expect(root().dataset['size']).toBe(size);
  });

  it.each(UPLOAD_ANIMATIONS.filter((a) => a !== 'none'))(
    'renders data-animation="%s"',
    (animation) => {
      const { root } = renderDropzone({ animation });

      expect(root().dataset['animation']).toBe(animation);
    },
  );
});
