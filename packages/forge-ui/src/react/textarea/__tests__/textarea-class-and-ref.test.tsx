import { render } from '@testing-library/react';
import { createRef } from 'react';

import { Input } from '../../input/index.ts';

import { Textarea } from '../textarea.tsx';
import { renderTextarea } from './textarea.mock.tsx';

describe('textarea class and ref', () => {
  it('adds className after its forge classes, as a string or a function', () => {
    const { textarea, rerender } = renderTextarea({ className: 'tall' });

    expect(textarea().className).toBe('forge-input forge-textarea tall');

    rerender(
      <Textarea
        aria-label="Message"
        className={(state) => (state.disabled ? 'off' : 'on')}
      />,
    );

    expect(textarea().className).toBe('forge-input forge-textarea on');
  });

  it('merges style with the rows variable', () => {
    const { textarea } = renderTextarea({
      resize: 'auto',
      style: { maxWidth: '30rem' },
    });

    expect(textarea().style.maxWidth).toBe('30rem');
    expect(textarea().style.getPropertyValue('--forge-textarea-rows')).toBe(
      '3',
    );
  });

  it('takes style as a function of the state', () => {
    const { textarea } = renderTextarea({
      style: (state) => ({ opacity: state.disabled ? 0.5 : 1 }),
      disabled: true,
    });

    expect(textarea().style.opacity).toBe('0.5');
  });

  it('forwards the ref to the textarea', () => {
    const ref = createRef<HTMLTextAreaElement>();
    const { textarea } = renderTextarea({ ref });

    expect(ref.current).toBe(textarea());
  });

  it('calls a callback ref like Input does, so a ref cleanup runs', () => {
    // React 19 calls a returned cleanup instead of calling the ref with
    // null. Textarea is an Input, so it must match Input's ref calls.
    const calls = (log: string[]) => (node: HTMLElement | null) => {
      log.push(node ? 'node' : 'null');
      return () => {
        log.push('cleanup');
      };
    };
    const input: string[] = [];
    const textarea: string[] = [];

    render(<Input aria-label="Name" ref={calls(input)} />).unmount();
    render(<Textarea aria-label="Message" ref={calls(textarea)} />).unmount();

    expect(textarea).toEqual(input);
  });

  it('calls a callback ref without a cleanup with null on unmount', () => {
    const log: string[] = [];

    render(
      <Textarea
        aria-label="Message"
        ref={(node) => {
          log.push(node ? 'node' : 'null');
        }}
      />,
    ).unmount();

    expect(log).toEqual(['node', 'null']);
  });
});
