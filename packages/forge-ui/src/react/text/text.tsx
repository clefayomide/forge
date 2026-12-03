'use client';

import { useRender } from '@base-ui/react/use-render';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { TextProps, TextState } from './types.ts';

// State keys become data-* attributes.
const stateAttributesMapping: useRender.Parameters<
  TextState,
  HTMLParagraphElement,
  undefined
>['stateAttributesMapping'] = {
  tabular: (value) => (value ? { 'data-tabular': '' } : null),
  animation: (value) => (value === 'none' ? null : { 'data-animation': value }),
};

/**
 * Body copy: a `<p>` by default, with a size, a tone and optional tabular
 * numbers. Use `render` for other elements, such as `<span />`.
 */
export const Text = forwardRef<HTMLParagraphElement, TextProps>(function Text(
  {
    size = 'md',
    tone = 'default',
    tabular = false,
    animation = 'none',
    className,
    render,
    ...props
  },
  ref,
) {
  const state: TextState = { size, tone, tabular, animation };

  return useRender({
    defaultTagName: 'p',
    render,
    ref,
    state,
    stateAttributesMapping,
    props: {
      ...props,
      className: withForgeClass('forge-text', className)(state),
    },
  });
});
