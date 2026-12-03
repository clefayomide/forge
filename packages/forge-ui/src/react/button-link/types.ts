import type { useRender } from '@base-ui/react/use-render';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import type {
  ButtonAnimation,
  ButtonSize,
  ButtonVariant,
} from '../button/index.ts';

/** The state passed to `className` and `render` functions. */
// A type alias, not an interface, so it satisfies useRender's
// `Record<string, unknown>` constraint without an index signature.
export type ButtonLinkState = {
  variant: ButtonVariant;
  size: ButtonSize;
  animation: ButtonAnimation;
  /** Whether a `startIcon` is shown. */
  startIcon: boolean;
  /** Whether an `endIcon` is shown. */
  endIcon: boolean;
};

export interface ButtonLinkProps extends Omit<
  ComponentPropsWithoutRef<'a'>,
  'className'
> {
  /**
   * Visual style, as on Button. Use `primary` for the main call to action of
   * a view.
   * @default 'primary'
   */
  variant?: ButtonVariant | undefined;
  /**
   * Height, padding and font size.
   * @default 'md'
   */
  size?: ButtonSize | undefined;
  /**
   * Opt-in motion, as on Button: `press`, `lift` or `shine`. Reduced to no
   * motion under `prefers-reduced-motion`.
   * @default 'none'
   */
  animation?: ButtonAnimation | undefined;
  /** Icon before the label, such as `<AddIcon />`. Decorative. */
  startIcon?: ReactNode;
  /** Icon after the label, such as `<ExternalLinkIcon />`. Decorative. */
  endIcon?: ReactNode;
  /**
   * CSS class applied to the element, or a function that returns a class
   * based on the component's state.
   */
  className?: string | ((state: ButtonLinkState) => string | undefined);
  /**
   * Replaces the `<a>` with a router link, such as `<Link href="/pricing" />`
   * from Next.js. The element must render an `<a>`.
   */
  render?: useRender.RenderProp<ButtonLinkState> | undefined;
}
