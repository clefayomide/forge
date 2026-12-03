import type { ReactElement } from 'react';

import type { ButtonProps, ButtonState } from '../button/index.ts';

/** The state passed to `className` and `render` functions. */
export type ButtonIconState = ButtonState;

/**
 * An icon button has no visible text, so it must be named with `aria-label`
 * or `aria-labelledby`. Leaving out both is a type error.
 */
type ButtonIconLabel =
  | {
      /** The action, such as "Close". Required unless `aria-labelledby` is set. */
      'aria-label': string;
      /** The id of an element whose text names the action. Required unless `aria-label` is set. */
      'aria-labelledby'?: string | undefined;
    }
  | {
      /** The action, such as "Close". Required unless `aria-labelledby` is set. */
      'aria-label'?: string | undefined;
      /** The id of an element whose text names the action. Required unless `aria-label` is set. */
      'aria-labelledby': string;
    };

export type ButtonIconProps = Omit<
  ButtonProps,
  'children' | 'startIcon' | 'endIcon' | 'aria-label' | 'aria-labelledby'
> &
  ButtonIconLabel & {
    /** The icon, such as `<CloseIcon />`. It is decorative: the label names the button. */
    children: ReactElement;
  };
