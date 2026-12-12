'use client';

import { Field as BaseField } from '@base-ui/react/field';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { FieldErrorProps } from './types.ts';

/**
 * The error message, in small destructive text. It shows while the field
 * is invalid (for one `match`ing validity state, or any), and the control
 * is described by it.
 */
export const Error = forwardRef<HTMLDivElement, FieldErrorProps>(function Error(
  { className, ...props },
  ref,
) {
  return (
    <BaseField.Error
      {...props}
      ref={ref}
      className={withForgeClass('forge-text forge-field-error', className)}
      data-size="sm"
    />
  );
});
