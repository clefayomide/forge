'use client';

import { Field as BaseField } from '@base-ui/react/field';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { FieldItemProps } from './types.ts';

/**
 * One option in a group of checkboxes or radios: a row of the control and
 * its label, sharing the Field's state.
 */
export const Item = forwardRef<HTMLDivElement, FieldItemProps>(function Item(
  { className, ...props },
  ref,
) {
  return (
    <BaseField.Item
      {...props}
      ref={ref}
      className={withForgeClass('forge-field-item', className)}
    />
  );
});
