import type { Input as BaseInput } from '@base-ui/react/input';

import type { INPUT_ANIMATIONS, INPUT_SIZES } from './constants.ts';

export type InputSize = (typeof INPUT_SIZES)[number];

export type InputAnimation = (typeof INPUT_ANIMATIONS)[number];

/** The state passed to `className` and `render` functions. */
export type InputState = BaseInput.State;

export interface InputProps extends Omit<BaseInput.Props, 'ref' | 'size'> {
  /**
   * Height, padding and font size, matching Button's sizes so they line up
   * in a row. (The native `size` attribute, a width in characters, isn't
   * available: set the width with CSS.)
   * @default 'md'
   */
  size?: InputSize | undefined;
  /**
   * Opt-in motion: `ring` grows the focus ring in, `shake` shakes the input
   * once when it becomes invalid, `glow` fades in a soft halo on focus.
   * Reduced to no motion under `prefers-reduced-motion`.
   * @default 'none'
   */
  animation?: InputAnimation | undefined;
}
