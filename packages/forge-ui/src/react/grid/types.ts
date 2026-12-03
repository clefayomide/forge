import type { useRender } from '@base-ui/react/use-render';
import type { ComponentPropsWithoutRef } from 'react';

import type { SpaceSize } from '../../internal/spacing/index.ts';

import type { GRID_ALIGNS, GRID_COLUMNS, GRID_JUSTIFIES } from './constants.ts';

export type GridColumns = (typeof GRID_COLUMNS)[number];

export type GridAlign = (typeof GRID_ALIGNS)[number];

export type GridJustify = (typeof GRID_JUSTIFIES)[number];

/** The state passed to `className` and `render` functions. */
// A type alias, not an interface, so it satisfies useRender's
// `Record<string, unknown>` constraint without an index signature.
export type GridState = {
  columns: GridColumns;
  gap: SpaceSize;
  align: GridAlign;
  justify: GridJustify;
};

export interface GridProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'className'
> {
  /**
   * The number of equal-width columns, from 1 to 12. `auto` fits as many
   * columns as the width allows, each at least
   * `--forge-grid-min-column-width` (15rem) wide, so the grid reflows on
   * narrow screens without breakpoints.
   * @default 1
   */
  columns?: GridColumns | undefined;
  /**
   * Space between rows and columns, from the spacing scale: `2xs` 0.25rem,
   * `xs` 0.5rem, `sm` 0.75rem, `md` 1rem, `lg` 1.25rem, `xl` 1.5rem,
   * `2xl` 1.75rem, `3xl` 2rem.
   * @default 'none'
   */
  gap?: SpaceSize | undefined;
  /**
   * Vertical alignment of each child inside its cell. `stretch` makes every
   * child in a row as tall as the tallest.
   * @default 'stretch'
   */
  align?: GridAlign | undefined;
  /**
   * Horizontal alignment of each child inside its cell. `stretch` makes
   * every child as wide as its column.
   * @default 'stretch'
   */
  justify?: GridJustify | undefined;
  /**
   * CSS class applied to the element, or a function that returns a class
   * based on the component's state.
   */
  className?: string | ((state: GridState) => string | undefined);
  /**
   * Replaces the `<div>` with a semantic element, such as `<main />`,
   * `<section />` or `<ul />`.
   */
  render?: useRender.RenderProp<GridState> | undefined;
}
