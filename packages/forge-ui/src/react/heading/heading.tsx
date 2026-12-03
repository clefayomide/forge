'use client';

import { useRender } from '@base-ui/react/use-render';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import { HEADING_DEFAULT_SIZES } from './constants.ts';
import type { HeadingProps, HeadingState } from './types.ts';

// State keys become data-* attributes. The level is already the tag name.
const stateAttributesMapping: useRender.Parameters<
  HeadingState,
  HTMLHeadingElement,
  undefined
>['stateAttributesMapping'] = {
  level: () => null,
  animation: (value) => (value === 'none' ? null : { 'data-animation': value }),
};

/**
 * A section heading, `<h1>` to `<h6>`. The level sets the document outline;
 * the size is chosen separately, so a level 2 heading can look small.
 */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  function Heading(
    { level = 2, size, animation = 'none', className, render, ...props },
    ref,
  ) {
    const state: HeadingState = {
      level,
      size: size ?? HEADING_DEFAULT_SIZES[level],
      animation,
    };

    return useRender({
      defaultTagName: `h${level}`,
      render,
      ref,
      state,
      stateAttributesMapping,
      props: {
        ...props,
        className: withForgeClass('forge-heading', className)(state),
      },
    });
  },
);
