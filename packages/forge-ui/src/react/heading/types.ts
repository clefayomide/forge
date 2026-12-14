import type { useRender } from '@base-ui/react/use-render';
import type { ComponentPropsWithoutRef } from 'react';

import type {
  HEADING_ANIMATIONS,
  HEADING_LEVELS,
  HEADING_SIZES,
} from './constants.ts';

export type HeadingLevel = (typeof HEADING_LEVELS)[number];

export type HeadingSize = (typeof HEADING_SIZES)[number];

export type HeadingAnimation = (typeof HEADING_ANIMATIONS)[number];

/** The state passed to `className` and `render` functions. */
// A type alias, not an interface, so it satisfies useRender's
// `Record<string, unknown>` constraint without an index signature.
export type HeadingState = {
  level: HeadingLevel;
  size: HeadingSize;
  animation: HeadingAnimation;
};

export interface HeadingProps extends Omit<
  ComponentPropsWithoutRef<'h2'>,
  'className'
> {
  /**
   * The heading level, which sets the element (`<h1>` to `<h6>`). Follow the
   * document outline: one `1` per page, and no skipped levels.
   * @default 2
   */
  level?: HeadingLevel | undefined;
  /**
   * Visual size, independent of the level. Defaults by level: 1 `xl`,
   * 2 `lg`, 3 `md`, 4 to 6 `sm`.
   */
  size?: HeadingSize | undefined;
  /**
   * Opt-in entrance motion, played once when the heading mounts: `fade-in`,
   * `slide-up` (fades in while rising) or `blur-in` (fades in from a blur).
   * Under `prefers-reduced-motion`, a short fade without movement.
   * @default 'none'
   */
  animation?: HeadingAnimation | undefined;
  /**
   * CSS class applied to the element, or a function that returns a class
   * based on the component's state.
   */
  className?: string | ((state: HeadingState) => string | undefined);
  /**
   * Replaces the `<h1>`–`<h6>` element, for example to compose it with
   * another component's title part.
   */
  render?: useRender.RenderProp<HeadingState> | undefined;
}
