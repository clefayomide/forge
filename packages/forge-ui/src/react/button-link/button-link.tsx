'use client';

import { useRender } from '@base-ui/react/use-render';
import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { ButtonLinkProps, ButtonLinkState } from './types.ts';

// State keys become data-* attributes; these match Button's.
const stateAttributesMapping: useRender.Parameters<
  ButtonLinkState,
  HTMLAnchorElement,
  undefined
>['stateAttributesMapping'] = {
  animation: (value) => (value === 'none' ? null : { 'data-animation': value }),
  startIcon: (value) => (value ? { 'data-start-icon': '' } : null),
  endIcon: (value) => (value ? { 'data-end-icon': '' } : null),
};

/**
 * A link styled as a Button. It renders a real `<a>`, so assistive
 * technology announces it as a link and it behaves like one (Enter follows
 * it, middle-click opens a new tab). Use it when the click navigates.
 */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  function ButtonLink(
    {
      variant = 'primary',
      size = 'md',
      animation = 'none',
      startIcon,
      endIcon,
      className,
      render,
      children,
      ...props
    },
    ref,
  ) {
    const state: ButtonLinkState = {
      variant,
      size,
      animation,
      startIcon: startIcon != null && startIcon !== false,
      endIcon: endIcon != null && endIcon !== false,
    };

    return useRender({
      defaultTagName: 'a',
      render,
      ref,
      state,
      stateAttributesMapping,
      props: {
        ...props,
        className: withForgeClass(
          'forge-button forge-button-link',
          className,
        )(state),
        children: (
          <>
            {startIcon}
            {children}
            {endIcon}
          </>
        ),
      },
    });
  },
);
