import { createRef } from 'react';

import { renderDropzone } from './upload-dropzone.mock.tsx';

describe('upload dropzone class and ref', () => {
  it('puts className and style on the root, and other props on the input', () => {
    const { root, input } = renderDropzone({
      className: 'wide',
      style: { maxWidth: '30rem' },
      name: 'docs',
    });

    expect(root().className).toBe(
      'forge-flex forge-upload-root forge-upload-dropzone wide',
    );
    expect(root().style.maxWidth).toBe('30rem');
    expect(input().name).toBe('docs');
  });

  it('forwards the ref to the input', () => {
    const ref = createRef<HTMLInputElement>();
    const { input } = renderDropzone({ ref });

    expect(ref.current).toBe(input());
  });
});
