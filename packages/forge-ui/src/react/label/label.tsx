'use client';

import { useRender } from '@base-ui/react/use-render';
import { forwardRef } from 'react';
import type { MouseEvent } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';

import type { LabelProps, LabelState } from './types.ts';

// State keys become data-* attributes.
const stateAttributesMapping: useRender.Parameters<
  LabelState,
  HTMLLabelElement,
  undefined
>['stateAttributesMapping'] = {
  disabled: (value) => (value ? { 'data-disabled': '' } : null),
  animation: (value) => (value === 'none' ? null : { 'data-animation': value }),
};

// Double-clicking the text inside a control (an input in the label) still
// selects it.
const CONTROLS = 'button, input, select, textarea';

/**
 * A caption for a form control: a `<label>`, tied to its control by
 * `htmlFor` or by wrapping it. Clicking it focuses or toggles the control;
 * double-clicking it doesn't select its text.
 */
export const Label = forwardRef<HTMLLabelElement, LabelProps>(function Label(
  {
    disabled = false,
    animation = 'none',
    className,
    render,
    onMouseDown,
    ...props
  },
  ref,
) {
  const state: LabelState = { disabled, animation };

  const handleMouseDown = (event: MouseEvent<HTMLLabelElement>) => {
    onMouseDown?.(event);

    if (event.detail < 2) return;
    // `closest` rather than `instanceof Element`, which fails for elements
    // from another window (an iframe or a pop-out portal).
    const target = event.target as Partial<Element> | null;
    if (target?.closest?.(CONTROLS)) {
      return;
    }

    event.preventDefault();
  };

  return useRender({
    defaultTagName: 'label',
    render,
    ref,
    state,
    stateAttributesMapping,
    props: {
      ...props,
      onMouseDown: handleMouseDown,
      className: withForgeClass('forge-label', className)(state),
    },
  });
});
