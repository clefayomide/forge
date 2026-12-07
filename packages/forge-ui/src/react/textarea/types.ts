import type { ComponentPropsWithoutRef } from 'react';

import type {
  InputAnimation,
  InputProps,
  InputSize,
  InputState,
} from '../input/index.ts';

import type { TEXTAREA_RESIZES } from './constants.ts';

export type TextareaSize = InputSize;

export type TextareaAnimation = InputAnimation;

export type TextareaResize = (typeof TEXTAREA_RESIZES)[number];

/** The state passed to a `className` function. */
export type TextareaState = InputState;

/**
 * Native textarea props Textarea handles itself: the value goes through
 * Base UI (so it works with Field), and `className` and `style` take the
 * same forms as Input's.
 */
type OwnProp = 'value' | 'defaultValue' | 'className' | 'style' | 'children';

export interface TextareaProps
  extends
    Omit<ComponentPropsWithoutRef<'textarea'>, OwnProp>,
    Pick<InputProps, 'className' | 'style' | 'onValueChange'> {
  /** The value. Use with `onValueChange` when controlled. */
  value?: string | undefined;
  /** The starting value, when uncontrolled. */
  defaultValue?: string | undefined;
  /**
   * Visible lines of text, and the starting height with `resize="auto"`.
   * @default 3
   */
  rows?: number | undefined;
  /**
   * Who sets the height: `vertical` lets people drag it taller, `none`
   * keeps `rows`, `auto` grows with the text (up to
   * `--forge-textarea-max-height`; browsers without CSS `field-sizing`
   * fall back to `vertical`).
   * @default 'vertical'
   */
  resize?: TextareaResize | undefined;
  /**
   * Padding and font size, matching Input's sizes.
   * @default 'md'
   */
  size?: TextareaSize | undefined;
  /**
   * Opt-in motion, as on Input: `ring` grows the focus ring in, `shake`
   * shakes it once when it becomes invalid, `glow` fades in a soft halo on
   * focus. Reduced to no motion under `prefers-reduced-motion`.
   * @default 'none'
   */
  animation?: TextareaAnimation | undefined;
}
