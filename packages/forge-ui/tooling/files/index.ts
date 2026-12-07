// Test helpers for the upload components: choose files and drop them as a
// browser does. Not `user.upload`: it replaces the input's `files` with a
// read-only getter, which no browser does, so a component couldn't write
// the list back. Not `fireEvent.drop`: happy-dom ignores a DragEvent's
// `dataTransfer` option, so the drop helper attaches one.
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

/** A drag event carrying files, as Chrome sends it (`types` is `['Files']`). */
function dragEvent(type: string, files: File[]): DragEvent {
  const list = new DataTransfer();
  for (const dragged of files) list.items.add(dragged);
  const event = new DragEvent(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'dataTransfer', {
    value: { files: list.files, types: ['Files'], dropEffect: 'none' },
  });

  return event;
}

/** Drags files over an element (dragenter, dragover); returns whether it accepted them. */
export function dragFilesOver(target: Element, files: File | File[]): boolean {
  let accepted = false;
  act(() => {
    target.dispatchEvent(dragEvent('dragenter', [files].flat()));
    accepted = !target.dispatchEvent(dragEvent('dragover', [files].flat()));
  });

  return accepted;
}

/** Drags files out of an element without dropping them. */
export function dragFilesOut(target: Element): void {
  act(() => {
    target.dispatchEvent(dragEvent('dragleave', []));
  });
}

/** Drags files onto an element and drops them. */
export function dropFiles(target: Element, files: File | File[]): void {
  dragFilesOver(target, files);
  act(() => {
    target.dispatchEvent(dragEvent('drop', [files].flat()));
  });
}
