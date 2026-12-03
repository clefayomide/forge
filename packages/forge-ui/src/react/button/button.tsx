'use client';

import { Button as BaseButton } from '@base-ui/react/button';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { ButtonProps } from './types.ts';

/**
 * Triggers an action. Built on Base UI's `Button`, so it keeps native button
 * semantics and keyboard behaviour, and can stay focusable while disabled.
 */
export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    animation = 'none',
    startIcon,
    endIcon,
    className,
    children,
    ...props
  },
  ref,
) {
  const hasStartIcon = startIcon != null && startIcon !== false;
  const hasEndIcon = endIcon != null && endIcon !== false;

  return (
    <BaseButton
      {...props}
      ref={ref}
      className={withForgeClass('forge-button', className)}
      data-variant={variant}
      data-size={size}
      data-animation={animation === 'none' ? undefined : animation}
      data-start-icon={hasStartIcon ? '' : undefined}
      data-end-icon={hasEndIcon ? '' : undefined}
    >
      {startIcon}
      {children}
      {endIcon}
    </BaseButton>
  );
});
