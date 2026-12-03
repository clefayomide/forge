'use client';

import { useRender } from '@base-ui/react/use-render';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { GridProps, GridState } from './types.ts';

// State keys become data-* attributes. Defaults are left off, so the
// element only carries what differs from a one-column grid.
const stateAttributesMapping: useRender.Parameters<
  GridState,
  HTMLDivElement,
  undefined
>['stateAttributesMapping'] = {
  columns: (value) => (value === 1 ? null : { 'data-columns': String(value) }),
  gap: (value) => (value === 'none' ? null : { 'data-gap': value }),
  align: (value) => (value === 'stretch' ? null : { 'data-align': value }),
  justify: (value) => (value === 'stretch' ? null : { 'data-justify': value }),
};

/**
 * Lays its children out in equal-width columns, with a gap from the spacing
 * scale. A `<div>` by default; use `render` for a semantic element.
 */
export const Grid = forwardRef<HTMLDivElement, GridProps>(function Grid(
  {
    columns = 1,
    gap = 'none',
    align = 'stretch',
    justify = 'stretch',
    className,
    render,
    ...props
  },
  ref,
) {
  const state: GridState = { columns, gap, align, justify };

  return useRender({
    defaultTagName: 'div',
    render,
    ref,
    state,
    stateAttributesMapping,
    props: {
      ...props,
      className: withForgeClass('forge-grid', className)(state),
    },
  });
});
