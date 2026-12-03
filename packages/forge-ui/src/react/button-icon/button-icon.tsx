'use client';

import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';
import { Button } from '../button/index.ts';

import type { ButtonIconProps } from './types.ts';

/**
 * A square button that shows only an icon, such as a close or menu button.
 * It is a Button with the same variants, sizes and animations, and it
 * requires an accessible name (`aria-label` or `aria-labelledby`).
 */
export const ButtonIcon = forwardRef<HTMLElement, ButtonIconProps>(
  function ButtonIcon({ variant = 'ghost', className, ...props }, ref) {
    return (
      <Button
        {...props}
        ref={ref}
        variant={variant}
        className={withForgeClass('forge-button-icon', className)}
      />
    );
  },
);
