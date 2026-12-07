import { render } from '@testing-library/react';
import { createRef } from 'react';

import { Input } from '../../input/index.ts';

import { PasswordInput } from '../password-input.tsx';
import { renderPasswordInput } from './password-input.mock.tsx';

describe('password input class and ref', () => {
  it('puts className on the input, after its forge class', () => {
    const { input } = renderPasswordInput({ className: 'wide' });

    expect(input().className).toBe('forge-input wide');
  });

  it('forwards an object ref to the input', () => {
    const ref = createRef<HTMLInputElement>();
    const { input } = renderPasswordInput({ ref });

    expect(ref.current).toBe(input());
  });

  it('calls a callback ref with the input', () => {
    let node: HTMLInputElement | null = null;
    const { input } = renderPasswordInput({
      ref: (element: HTMLInputElement | null) => {
        node = element;
      },
    });

    expect(node).toBe(input());
  });

  it('passes a callback ref through untouched, like Input, so a ref cleanup runs', () => {
    // React 19 calls a returned cleanup instead of calling the ref with null;
    // React 18 calls it with null. Either way, both components must match.
    const calls =
      (name: string, log: string[]) => (node: HTMLInputElement | null) => {
        log.push(`${name}:${node ? 'node' : 'null'}`);
        return () => {
          log.push(`${name}:cleanup`);
        };
      };
    const inputLog: string[] = [];
    const passwordLog: string[] = [];

    render(<Input aria-label="Name" ref={calls('ref', inputLog)} />).unmount();
    render(
      <PasswordInput aria-label="Password" ref={calls('ref', passwordLog)} />,
    ).unmount();

    expect(passwordLog).toEqual(inputLog);
  });
});
