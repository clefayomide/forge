'use client';

import { forwardRef } from 'react';

import { withForgeClass } from '../../internal/class-name/index.ts';
import { Input } from '../input/index.ts';

import { DEFAULT_TEXTAREA_ROWS } from './constants.ts';
import type { TextareaProps } from './types.ts';

/**
 * A multi-line text field: Forge's Input rendered as a `<textarea>`, so it
 * has Input's sizes, states and animations and works inside a Base UI
 * Field. Its height comes from `rows`; `resize` decides whether people can
 * drag it taller or it grows with the text.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      rows = DEFAULT_TEXTAREA_ROWS,
      resize = 'vertical',
      size,
      animation,
      className,
      style,
      value,
      defaultValue,
      onValueChange,
      id,
      name,
      disabled,
      ...props
    },
    ref,
  ) {
    // With resize="auto" the height follows the text, so the CSS needs the
    // number of rows for the minimum height.
    const rowsStyle =
      resize === 'auto' ? { '--forge-textarea-rows': rows } : undefined;

    return (
      <Input
        // Base UI's Input handles the value, Field and states; the
        // textarea element carries the ref and its own props.
        render={<textarea {...props} ref={ref} rows={rows} />}
        className={withForgeClass('forge-textarea', className)}
        style={(state) => ({
          ...rowsStyle,
          ...(typeof style === 'function' ? style(state) : style),
        })}
        size={size}
        animation={animation}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        id={id}
        name={name}
        disabled={disabled}
        data-resize={resize}
      />
    );
  },
);
