import type { Button as BaseButton } from '@base-ui/react/button';
import type { ReactNode } from 'react';

import type {
  BUTTON_ANIMATIONS,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
} from './constants.ts';

export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];

export type ButtonSize = (typeof BUTTON_SIZES)[number];

export type ButtonAnimation = (typeof BUTTON_ANIMATIONS)[number];

/** The state passed to `className` and `render` functions. */
export type ButtonState = BaseButton.State;

export interface ButtonProps extends Omit<BaseButton.Props, 'ref'> {
  /**
   * Visual style. Use `primary` for the main action of a view, and
   * `destructive` only for actions that delete or cannot be undone.
   * @default 'primary'
   */
  variant?: ButtonVariant | undefined;
  /**
   * Height, padding and font size.
   * @default 'md'
   */
  size?: ButtonSize | undefined;
  /**
   * Opt-in motion: `press` scales down while pressed, `lift` raises the
   * button on hover, `shine` sweeps a highlight across it on hover.
   * Reduced to no motion under `prefers-reduced-motion`.
   * @default 'none'
   */
  animation?: ButtonAnimation | undefined;
  /**
   * Icon before the label, such as `<AddIcon />`. Button sets the spacing
   * and tightens the padding on that side. The icon is decorative: the
   * label names the button.
   */
  startIcon?: ReactNode;
  /**
   * Icon after the label, such as `<NextIcon />`. Button sets the spacing
   * and tightens the padding on that side. The icon is decorative: the
   * label names the button.
   */
  endIcon?: ReactNode;
}
