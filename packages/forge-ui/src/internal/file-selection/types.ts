import type { Input as BaseInput } from '@base-ui/react/input';
import type { CSSProperties } from 'react';

import type { InputSize } from '../../react/input/index.ts';

import type { UPLOAD_ANIMATIONS } from './constants.ts';

export type UploadSize = InputSize;

export type UploadAnimation = (typeof UPLOAD_ANIMATIONS)[number];

/** Why a file wasn't added. */
export type UploadRejectionReason = 'type' | 'size' | 'count';

/** A file that wasn't added, and why. */
export interface UploadRejection {
  file: File;
  /**
   * `type`: it doesn't match `accept`. `size`: it's larger than `maxSize`.
   * `count`: `maxFiles` (or a single-file upload) is already full.
   */
  reason: UploadRejectionReason;
}

/** The rules a new file must pass to be added. */
export interface FileSelectionRules {
  multiple: boolean;
  accept: string | undefined;
  maxFiles: number | undefined;
  maxSize: number | undefined;
}

/**
 * Input props the upload components don't take: they set `type` themselves,
 * a file input's value can't be set, `className` and `style` go to the root
 * instead, and `size` is their own.
 */
type OmittedInputProp =
  | 'ref'
  | 'size'
  | 'type'
  | 'value'
  | 'defaultValue'
  | 'onValueChange'
  | 'className'
  | 'style'
  | 'render'
  | 'children';

/** Props every upload component takes. */
export interface UploadBaseProps extends Omit<
  BaseInput.Props,
  OmittedInputProp
> {
  /**
   * Height of the controls, matching Button and Input.
   * @default 'md'
   */
  size?: UploadSize | undefined;
  /**
   * Opt-in motion for files as they appear: `fade-in` or `slide-up`.
   * Under `prefers-reduced-motion`, a short fade without movement.
   * @default 'none'
   */
  animation?: UploadAnimation | undefined;
  /**
   * The largest file accepted, in bytes. Larger files aren't added and are
   * reported to `onReject`.
   */
  maxSize?: number | undefined;
  /**
   * Called with the chosen files whenever they change: added, removed, or
   * cleared by a form reset.
   */
  onFilesChange?: ((files: File[]) => void) | undefined;
  /**
   * Called with the files that weren't added (wrong type, too large, or
   * over the limit). A short message is also shown and announced.
   */
  onReject?: ((rejections: UploadRejection[]) => void) | undefined;
  /**
   * Classes for the root. Other props, and the ref, go to the file input.
   */
  className?: string | undefined;
  /** Styles for the root. */
  style?: CSSProperties | undefined;
}
