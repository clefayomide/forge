import type {
  UploadBaseProps,
  UploadRejection,
} from '../../internal/file-selection/index.ts';

/** Text for the drop area and the file list, for translation. */
export interface UploadDropzoneLabels {
  /** The drop area's text for one file, such as "Drop a file here, or click to browse". */
  prompt: string;
  /** The drop area's text with `multiple`. */
  promptMultiple: string;
  /** The name of a file's remove button, such as "Remove report.pdf". */
  remove: (fileName: string) => string;
  /** A file's size, such as "1.2 MB". */
  fileSize: (bytes: number) => string;
  /** The message for files that weren't added. */
  rejected: (rejections: UploadRejection[]) => string;
}

export interface UploadDropzoneProps extends UploadBaseProps {
  /**
   * A hint under the prompt, such as "PDF or CSV, up to 5 MB". It's also
   * the input's description for screen readers, unless `aria-describedby`
   * is given.
   */
  description?: string | undefined;
  /**
   * The most files that can be chosen with `multiple`. More are reported
   * to `onReject`.
   */
  maxFiles?: number | undefined;
  /** The drop area's and list's text, for translation. Defaults to English. */
  labels?: Partial<UploadDropzoneLabels> | undefined;
}
