'use client';

import { Input as BaseInput } from '@base-ui/react/input';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { InputProps } from './types.ts';

/**
 * A single-line text field: a native `<input>`. Built on Base UI's `Input`,
 * so inside a Field it is labelled, described and validated automatically.
 * Mark it invalid on its own with `aria-invalid`.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = 'md', animation = 'none', className, ...props },
  ref,
) {
  return (
    <BaseInput
      {...props}
      ref={ref}
      className={withForgeClass('forge-input', className)}
      data-size={size}
      data-animation={animation === 'none' ? undefined : animation}
    />
  );
});
