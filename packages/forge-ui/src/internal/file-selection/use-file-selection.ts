'use client';

import type { Input as BaseInput } from '@base-ui/react/input';
import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import { selectFiles } from './select-files.ts';
import type { FileSelectionRules, UploadRejection } from './types.ts';

type InputChangeHandler = NonNullable<BaseInput.Props['onChange']>;

interface FileSelectionOptions extends FileSelectionRules {
  onChange: BaseInput.Props['onChange'];
  onFilesChange: ((files: File[]) => void) | undefined;
  onReject: ((rejections: UploadRejection[]) => void) | undefined;
}

export interface FileSelection {
  /** The chosen files, in order. */
  files: File[];
  /** The files the last pick or drop didn't add. */
  rejections: UploadRejection[];
  /** For the root: the input and remove buttons are found inside it. */
  rootRef: RefObject<HTMLDivElement | null>;
  /** The input's change handler. */
  handleChange: InputChangeHandler;
  /** Adds files (from a drop), as a pick would. */
  add: (files: File[]) => void;
  /** Whether the input is disabled (by its prop, a fieldset or a Field). */
  isDisabled: () => boolean;
  /** Opens the file chooser, unless the input is disabled. */
  open: () => void;
  /** Removes the file at `index`, then moves focus to a neighbour. */
  remove: (index: number) => void;
}

const sameList = (a: File[], b: File[]) =>
  a.length === b.length && a.every((file, index) => file === b[index]);

/**
 * The file list shared by the upload components. The native input stays the
 * source of truth for forms: every change is written back to `input.files`.
 * The input and the remove buttons (`.forge-upload-remove`) are found in
 * `rootRef`, so the caller's ref can go to the input untouched.
 */
export function useFileSelection(options: FileSelectionOptions): FileSelection {
  const [files, setFiles] = useState<File[]>([]);
  const [rejections, setRejections] = useState<UploadRejection[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  // The latest files, for handlers that run before a re-render.
  const filesRef = useRef<File[]>([]);
  // True while this hook fires `input` and `change` itself.
  const syncing = useRef(false);
  const pendingFocus = useRef<number | null>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const getInput = () =>
    rootRef.current?.querySelector<HTMLInputElement>('.forge-upload-input') ??
    null;

  const commit = (next: File[], rejected: UploadRejection[]) => {
    const changed = !sameList(filesRef.current, next);
    filesRef.current = next;
    setRejections(rejected);
    if (changed) {
      setFiles(next);
      options.onFilesChange?.(next);
    }
    if (rejected.length > 0) options.onReject?.(rejected);
  };

  const write = (input: HTMLInputElement, next: File[]) => {
    if (sameList([...(input.files ?? [])], next)) return;
    const list = new DataTransfer();
    for (const file of next) list.items.add(file);
    input.files = list.files;
  };

  // Writes `next` to the input and fires `input` and `change`, as a browser
  // does when files are chosen, so onChange, form libraries and Field
  // validation all see it.
  const apply = (next: File[], rejected: UploadRejection[]) => {
    const input = getInput();
    if (!input) return;
    write(input, next);
    commit(next, rejected);
    syncing.current = true;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    syncing.current = false;
  };

  const handleChange: InputChangeHandler = (event) => {
    if (!syncing.current) {
      // A pick from the file chooser: the input holds only the new files.
      const input = event.currentTarget;
      const result = selectFiles(
        filesRef.current,
        [...(input.files ?? [])],
        options,
      );
      write(input, result.files);
      commit(result.files, result.rejections);
    }
    options.onChange?.(event);
  };

  const add = (incoming: File[]) => {
    const result = selectFiles(filesRef.current, incoming, options);
    apply(result.files, result.rejections);
  };

  const remove = (index: number) => {
    if (isDisabled()) return;
    pendingFocus.current = index;
    apply(
      filesRef.current.filter((_, i) => i !== index),
      [],
    );
  };

  const open = () => {
    const input = getInput();
    if (!input || input.disabled) return;
    input.focus({ preventScroll: true });
    input.click();
  };

  const isDisabled = () => getInput()?.disabled ?? true;

  // After a removal, focus the remove button that took its place (or the
  // one before), or the input when none are left.
  useEffect(() => {
    const index = pendingFocus.current;
    if (index === null) return;
    pendingFocus.current = null;

    const buttons = rootRef.current?.querySelectorAll<HTMLElement>(
      '.forge-upload-remove',
    );
    const next = buttons?.[Math.min(index, buttons.length - 1)];
    (next ?? getInput())?.focus();
  }, [files]);

  // A form reset empties the input without a change event. The reset event
  // fires before the reset, so read the input once it's done. The timer
  // outlives re-renders (a parent's onReset often sets state): only
  // unmounting cancels it.
  useEffect(() => {
    const form = getInput()?.form;
    if (!form) return;

    const sync = () => {
      clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => {
        const input = getInput();
        if (input?.files?.length === 0 && filesRef.current.length > 0) {
          commit([], []);
        }
      });
    };
    form.addEventListener('reset', sync);

    return () => form.removeEventListener('reset', sync);
  });

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  return {
    files,
    rejections,
    rootRef,
    handleChange,
    add,
    isDisabled,
    open,
    remove,
  };
}
