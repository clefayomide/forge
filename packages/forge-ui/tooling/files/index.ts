// Test helpers for the upload components: choose files as a browser does.
// Not `user.upload`: it replaces the input's `files` with a read-only
// getter, which no browser does, so a component couldn't write the list
// back.
import { act } from '@testing-library/react';

/** A small file with the given name and MIME type (`size` bytes long). */
export function file(name: string, type = 'text/plain', size?: number): File {
  return new File([size === undefined ? name : 'x'.repeat(size)], name, {
    type,
  });
}

/** Chooses files in a file input: sets its real `files` and fires `input` and `change`. */
export function chooseFiles(input: HTMLElement, files: File | File[]): void {
  const list = new DataTransfer();
  for (const chosen of [files].flat()) list.items.add(chosen);
  act(() => {
    (input as HTMLInputElement).files = list.files;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
}
