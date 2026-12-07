'use client';

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import type { MouseEvent } from 'react';

import { HideIcon, ShowIcon } from '../../icons/index.ts';
import { ButtonIcon } from '../button-icon/index.ts';
import { Flex } from '../flex/index.ts';
import { Input } from '../input/index.ts';

import { DEFAULT_PASSWORD_INPUT_LABELS } from './constants.ts';
import type { PasswordInputProps } from './types.ts';

// Pressing the button with a pointer keeps the caret in the input, so typing
// carries on. Keyboard users still reach the button with Tab.
const keepInputFocus = (event: MouseEvent) => event.preventDefault();

/**
 * A password field: an Input with a button that shows or hides the
 * password. The password is hidden again when its form is submitted, so
 * browsers and password managers still treat it as a password.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    {
      visible: visibleProp,
      defaultVisible = false,
      onVisibleChange,
      labels,
      size = 'md',
      id: idProp,
      disabled = false,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const [uncontrolled, setUncontrolled] = useState(defaultVisible);
    // Bumped on each submit, so the type check below runs even when no other
    // state changed (a controlled parent that keeps `visible`).
    const [, setSubmits] = useState(0);
    const visible = visibleProp ?? uncontrolled;
    // The wrapper, to find the input without merging refs: the caller's ref
    // goes to Input untouched (so a React 19 ref cleanup still runs).
    const wrapperRef = useRef<HTMLDivElement>(null);
    const getInput = () => wrapperRef.current?.querySelector('input') ?? null;
    const text = { ...DEFAULT_PASSWORD_INPUT_LABELS, ...labels };

    const setVisible = useCallback(
      (next: boolean) => {
        // Unused while `visible` is passed, which always takes precedence.
        setUncontrolled(next);
        onVisibleChange?.(next);
      },
      [onVisibleChange],
    );

    // Hide the password before the form submits. The form isn't rendered
    // here, so its submit event is only reachable with a native listener.
    useEffect(() => {
      const input = getInput();
      const form = input?.form;
      if (!input || !form || !visible) return;

      const hide = () => {
        // Change the type now, while the browser is still submitting, rather
        // than waiting for React to re-render with the state below.
        input.type = 'password';
        setVisible(false);
        setSubmits((count) => count + 1);
      };
      form.addEventListener('submit', hide);
      return () => form.removeEventListener('submit', hide);
    }, [visible, setVisible]);

    // The submit listener changes the type directly. If a controlled parent
    // keeps `visible` true, the prop doesn't change, and React 18 doesn't
    // rewrite an unchanged `type` (React 19 does), so put it back here.
    useEffect(() => {
      const input = getInput();
      const type = visible ? 'text' : 'password';
      if (input && input.type !== type) input.type = type;
    });

    return (
      <Flex ref={wrapperRef} className="forge-password-input" data-size={size}>
        <Input
          {...props}
          ref={ref}
          id={id}
          type={visible ? 'text' : 'password'}
          size={size}
          disabled={disabled}
        />
        <ButtonIcon
          className="forge-password-input-toggle"
          size="sm"
          aria-label={text.show}
          aria-pressed={visible}
          aria-controls={id}
          disabled={disabled}
          onMouseDown={keepInputFocus}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <HideIcon /> : <ShowIcon />}
        </ButtonIcon>
      </Flex>
    );
  },
);
