import { render } from '@testing-library/react';
import { createRef } from 'react';

import { Input } from '../../input/index.ts';

import { Upload } from '../upload.tsx';
import { renderUpload } from './upload.mock.tsx';

describe('upload class and ref', () => {
  it('puts className and style on the root, after its forge classes', () => {
    const { root } = renderUpload({
      className: 'wide',
      style: { maxWidth: '20rem' },
    });

    expect(root().className).toBe(
      'forge-flex forge-upload-root forge-upload wide',
    );
    expect(root().style.maxWidth).toBe('20rem');
  });

  it('passes other props to the input', () => {
    const { input } = renderUpload({ name: 'docs', accept: 'image/*' });

    expect(input().name).toBe('docs');
    expect(input().accept).toBe('image/*');
  });

  it('forwards the ref to the input', () => {
    const ref = createRef<HTMLInputElement>();
    const { input } = renderUpload({ ref });

    expect(ref.current).toBe(input());
  });

  it('passes a callback ref through untouched, like Input, so a ref cleanup runs', () => {
    const calls = (log: string[]) => (node: HTMLInputElement | null) => {
      log.push(node ? 'node' : 'null');
      return () => {
        log.push('cleanup');
      };
    };
    const inputLog: string[] = [];
    const uploadLog: string[] = [];

    render(<Input aria-label="Name" ref={calls(inputLog)} />).unmount();
    render(<Upload aria-label="Docs" ref={calls(uploadLog)} />).unmount();

    expect(uploadLog).toEqual(inputLog);
  });
});
