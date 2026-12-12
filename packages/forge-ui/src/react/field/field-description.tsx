'use client';

import { Field as BaseField } from '@base-ui/react/field';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { FieldDescriptionProps } from './types.ts';

/**
 * A hint about the field, in small muted text like `<Text size="sm"
 * tone="muted">`. The control is described by it (`aria-describedby`).
 */
export const Description = forwardRef<
  HTMLParagraphElement,
  FieldDescriptionProps
>(function Description({ className, ...props }, ref) {
  return (
    <BaseField.Description
      {...props}
      ref={ref}
      className={withForgeClass(
        'forge-text forge-field-description',
        className,
      )}
      data-size="sm"
      data-tone="muted"
    />
  );
});
