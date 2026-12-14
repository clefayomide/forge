import type { useRender } from '@base-ui/react/use-render';
import type { ComponentPropsWithoutRef } from 'react';

import type { TEXT_ANIMATIONS, TEXT_SIZES, TEXT_TONES } from './constants.ts';

export type TextSize = (typeof TEXT_SIZES)[number];

export type TextTone = (typeof TEXT_TONES)[number];

export type TextAnimation = (typeof TEXT_ANIMATIONS)[number];

/** The state passed to `className` and `render` functions. */
// A type alias, not an interface, so it satisfies useRender's
// `Record<string, unknown>` constraint without an index signature.
export type TextState = {
  size: TextSize;
  tone: TextTone;
  tabular: boolean;
  mono: boolean;
  animation: TextAnimation;
};

export interface TextProps extends Omit<
  ComponentPropsWithoutRef<'p'>,
  'className'
> {
  /**
   * Font size: `xs` for fine print, `sm` for secondary text, `md` for body
   * copy, `lg` for lead paragraphs.
   * @default 'md'
   */
  size?: TextSize | undefined;
  /**
   * Colour: `default` for body copy, `muted` for secondary text such as
   * descriptions, hints and timestamps.
   * @default 'default'
   */
  tone?: TextTone | undefined;
  /**
   * Gives every digit the same width, so numbers line up in columns and
   * don't shift as they change.
   * @default false
   */
  tabular?: boolean | undefined;
  /**
   * Sets the text in the monospace font, for code-like values such as IDs,
   * keys, file names and commands. It changes only the font: pair it with
   * `render={<code />}` when the text is code.
   * @default false
   */
  mono?: boolean | undefined;
  /**
   * Opt-in entrance motion, played once when the text mounts: `fade-in`,
   * `slide-up` (fades in while rising) or `blur-in` (fades in from a blur).
   * Under `prefers-reduced-motion`, a short fade without movement.
   * @default 'none'
   */
  animation?: TextAnimation | undefined;
  /**
   * CSS class applied to the element, or a function that returns a class
   * based on the component's state.
   */
  className?: string | ((state: TextState) => string | undefined);
  /**
   * Replaces the `<p>`, for example with `<span />` for text inside a line,
   * or `<time />`.
   */
  render?: useRender.RenderProp<TextState> | undefined;
}
