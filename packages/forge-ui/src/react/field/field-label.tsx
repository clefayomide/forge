'use client';

import { Field as BaseField } from '@base-ui/react/field';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { FieldLabelProps } from './types.ts';

/**
 * The field's label, styled like Label. It's tied to the control in the
 * same Field, and dimmed when the Field is disabled.
 */
export const Label = forwardRef<HTMLLabelElement, FieldLabelProps>(
  function Label({ className, ...props }, ref) {
    return (
      <BaseField.Label
        {...props}
        ref={ref}
        className={withForgeClass('forge-label forge-field-label', className)}
      />
    );
  },
);
