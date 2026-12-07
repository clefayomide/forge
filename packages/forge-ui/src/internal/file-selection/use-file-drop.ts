'use client';

import { useRef, useState } from 'react';
import type { DragEvent } from 'react';

import type { FileSelection } from './use-file-selection.ts';

interface FileDrop {
  /** Whether files are being dragged over the drop target. */
  dragging: boolean;
  /** Spread on an element to make it a drop target. */
  dropProps: {
    onDragEnter: (event: DragEvent) => void;
    onDragOver: (event: DragEvent) => void;
    onDragLeave: (event: DragEvent) => void;
    onDrop: (event: DragEvent) => void;
  };
}

const hasFiles = (event: DragEvent) =>
  [...event.dataTransfer.types].includes('Files');

/**
 * Makes an element a drop target for files, added to `selection` as a pick
 * would be. Drags of anything other than files, and drags while the input
 * is disabled, are left to the browser.
 */
export function useFileDrop({
  add,
  isDisabled,
}: Pick<FileSelection, 'add' | 'isDisabled'>): FileDrop {
  const [dragging, setDragging] = useState(false);
  const depth = useRef(0);
  const accepts = (event: DragEvent) => hasFiles(event) && !isDisabled();

  return {
    dragging,
    dropProps: {
      onDragEnter: (event) => {
        if (!accepts(event)) return;
        event.preventDefault();
        depth.current += 1;
        setDragging(true);
      },
      onDragOver: (event) => {
        if (!accepts(event)) return;
        // Without this, the browser opens the file instead of dropping it.
        event.preventDefault();
        event.dataTransfer.dropEffect = 'copy';
      },
      onDragLeave: (event) => {
        if (!hasFiles(event)) return;
        // Leaving a child fires dragleave too; count to know when it's gone.
        depth.current = Math.max(0, depth.current - 1);
        if (depth.current === 0) setDragging(false);
      },
      onDrop: (event) => {
        depth.current = 0;
        setDragging(false);
        if (!accepts(event)) return;
        event.preventDefault();
        add([...event.dataTransfer.files]);
      },
    },
  };
}
