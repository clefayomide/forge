'use client';

import { useRender } from '@base-ui/react/use-render';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { FlexProps, FlexState } from './types.ts';

// State keys become data-* attributes. Defaults are left off, so the
// element only carries what differs from plain `display: flex`.
const stateAttributesMapping: useRender.Parameters<
  FlexState,
  HTMLDivElement,
  undefined
>['stateAttributesMapping'] = {
  direction: (value) => (value === 'row' ? null : { 'data-direction': value }),
  gap: (value) => (value === 'none' ? null : { 'data-gap': value }),
  align: (value) => (value === 'stretch' ? null : { 'data-align': value }),
  justify: (value) => (value === 'start' ? null : { 'data-justify': value }),
  wrap: (value) => (value ? { 'data-wrap': '' } : null),
};

/**
 * Lays its children out in a row or a column, with a gap from the spacing
 * scale. A `<div>` by default; use `render` for a semantic element.
 */
export const Flex = forwardRef<HTMLDivElement, FlexProps>(function Flex(
  {
    direction = 'row',
    gap = 'none',
    align = 'stretch',
    justify = 'start',
    wrap = false,
    className,
    render,
    ...props
  },
  ref,
) {
  const state: FlexState = { direction, gap, align, justify, wrap };

  return useRender({
    defaultTagName: 'div',
    render,
    ref,
    state,
    stateAttributesMapping,
    props: {
      ...props,
      className: withForgeClass('forge-flex', className)(state),
    },
  });
});
