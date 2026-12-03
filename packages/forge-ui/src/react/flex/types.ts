import type { useRender } from '@base-ui/react/use-render';
import type { ComponentPropsWithoutRef } from 'react';

import type { SpaceSize } from '../../internal/spacing/index.ts';

import type {
  FLEX_ALIGNS,
  FLEX_DIRECTIONS,
  FLEX_JUSTIFIES,
} from './constants.ts';

export type FlexDirection = (typeof FLEX_DIRECTIONS)[number];

export type FlexAlign = (typeof FLEX_ALIGNS)[number];

export type FlexJustify = (typeof FLEX_JUSTIFIES)[number];

/** The state passed to `className` and `render` functions. */
// A type alias, not an interface, so it satisfies useRender's
// `Record<string, unknown>` constraint without an index signature.
export type FlexState = {
  direction: FlexDirection;
  gap: SpaceSize;
  align: FlexAlign;
  justify: FlexJustify;
  wrap: boolean;
};

export interface FlexProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'className'
> {
  /**
   * Lays the children out in a `row` (side by side) or a `column` (stacked).
   * The `-reverse` directions show them in the opposite order, but the
   * reading and tab order still follow the source, so use them only when
   * that order still makes sense (for example, a button row that puts the
   * primary action last on screen but first for keyboard users).
   * @default 'row'
   */
  direction?: FlexDirection | undefined;
  /**
   * Space between the children, from the spacing scale: `2xs` 0.25rem,
   * `xs` 0.5rem, `sm` 0.75rem, `md` 1rem, `lg` 1.25rem, `xl` 1.5rem,
   * `2xl` 1.75rem, `3xl` 2rem.
   * @default 'none'
   */
  gap?: SpaceSize | undefined;
  /**
   * Cross-axis alignment: how children line up across the direction
   * (vertically in a row).
   * @default 'stretch'
   */
  align?: FlexAlign | undefined;
  /**
   * Main-axis distribution: where children sit along the direction.
   * `between` pushes the first and last child to the edges.
   * @default 'start'
   */
  justify?: FlexJustify | undefined;
  /**
   * Lets children wrap onto more lines when they don't fit.
   * @default false
   */
  wrap?: boolean | undefined;
  /**
   * CSS class applied to the element, or a function that returns a class
   * based on the component's state.
   */
  className?: string | ((state: FlexState) => string | undefined);
  /**
   * Replaces the `<div>` with a semantic element, such as `<main />`,
   * `<nav />`, `<section />` or `<ul />`.
   */
  render?: useRender.RenderProp<FlexState> | undefined;
}
