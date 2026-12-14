'use client';

import { Field as BaseField } from '@base-ui/react/field';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { FieldRootProps } from './types.ts';

/**
 * Groups a form control with its label, description and error, and
 * validates it. Put an Input, Textarea, PasswordInput or Upload inside it
 * directly: the parts are linked automatically.
 */
export const Root = forwardRef<HTMLDivElement, FieldRootProps>(function Root(
  { animation = 'none', className, ...props },
  ref,
) {
  return (
    <BaseField.Root
      {...props}
      ref={ref}
      className={withForgeClass('forge-field', className)}
      data-animation={animation === 'none' ? undefined : animation}
    />
  );
});
