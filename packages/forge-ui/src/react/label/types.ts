import type { useRender } from '@base-ui/react/use-render';
import type { ComponentPropsWithoutRef } from 'react';

import type { LABEL_ANIMATIONS } from './constants.ts';

export type LabelAnimation = (typeof LABEL_ANIMATIONS)[number];

/** The state passed to `className` and `render` functions. */
// A type alias, not an interface, so it satisfies useRender's
// `Record<string, unknown>` constraint without an index signature.
export type LabelState = {
  disabled: boolean;
  animation: LabelAnimation;
};

export interface LabelProps extends Omit<
  ComponentPropsWithoutRef<'label'>,
  'className'
> {
  /**
   * Shows the label as disabled, to match a disabled control. It only
   * changes the styling: disable the control itself as well.
   * @default false
   */
  disabled?: boolean | undefined;
  /**
   * Opt-in entrance motion, played once when the label mounts: `fade-in`.
   * Under `prefers-reduced-motion`, a shorter fade.
   * @default 'none'
   */
  animation?: LabelAnimation | undefined;
  /**
   * CSS class applied to the element, or a function that returns a class
   * based on the component's state.
   */
  className?: string | ((state: LabelState) => string | undefined);
  /**
   * Replaces the `<label>`. Keep a `<label>` (the default) for form controls;
   * a label for something that isn't a form control, such as a group, can
   * render a `<span />` that the group names with `aria-labelledby`.
   */
  render?: useRender.RenderProp<LabelState> | undefined;
}
