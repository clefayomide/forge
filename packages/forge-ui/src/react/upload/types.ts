import type {
  UploadBaseProps,
  UploadRejection,
} from '../../internal/file-selection/index.ts';

export type {
  UploadAnimation,
  UploadRejection,
  UploadRejectionReason,
  UploadSize,
} from '../../internal/file-selection/index.ts';

/** Text for the button and the file chips, for translation. */
export interface UploadLabels {
  /** The button's text when one file can be chosen, such as "Choose file". */
  choose: string;
  /** The button's text with `multiple`, such as "Choose files". */
  chooseMultiple: string;
  /** Shown beside the button until a file is chosen. */
  empty: string;
  /** The name of a chip's remove button, such as "Remove report.pdf". */
  remove: (fileName: string) => string;
  /** The chip that sums up the files past `maxChips`, such as "+2 more". */
  more: (count: number) => string;
  /** The message for files that weren't added. */
  rejected: (rejections: UploadRejection[]) => string;
}

export interface UploadProps extends UploadBaseProps {
  /**
   * The most files that can be chosen with `multiple`. More are reported
   * to `onReject`.
   */
  maxFiles?: number | undefined;
  /**
   * How many file chips show; the rest are summed up as "+N more".
   * @default 3
   */
  maxChips?: number | undefined;
  /** The button's and chips' text, for translation. Defaults to English. */
  labels?: Partial<UploadLabels> | undefined;
}
