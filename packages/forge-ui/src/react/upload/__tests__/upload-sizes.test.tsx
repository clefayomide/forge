import { INPUT_SIZES } from '../../input/constants.ts';

import { renderUpload } from './upload.mock.tsx';

describe('upload sizes', () => {
  it.each(INPUT_SIZES)('sizes the root and the button %s', (size) => {
    const { root, trigger } = renderUpload({ size });

    expect(root().dataset['size']).toBe(size);
    expect(trigger().dataset['size']).toBe(size);
  });
});
