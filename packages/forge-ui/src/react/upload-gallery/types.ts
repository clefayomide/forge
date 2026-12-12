import type {
  UploadBaseProps,
  UploadRejection,
} from '../../internal/file-selection/index.ts';

/** Text for the add tile and the thumbnails, for translation. */
export interface UploadGalleryLabels {
  /** The add tile's text, such as "Add images". */
  add: string;
  /** The name of a thumbnail's remove button, such as "Remove photo.jpg". */
  remove: (fileName: string) => string;
  /** The message for files that weren't added. */
  rejected: (rejections: UploadRejection[]) => string;
}

export interface UploadGalleryProps extends Omit<UploadBaseProps, 'multiple'> {
  /**
   * The file types accepted.
   * @default 'image/*'
   */
  accept?: string | undefined;
  /**
   * The most images that can be chosen. The add tile is hidden once it's
   * reached, and more are reported to `onReject`.
   */
  maxFiles?: number | undefined;
  /** The add tile's and thumbnails' text, for translation. Defaults to English. */
  labels?: Partial<UploadGalleryLabels> | undefined;
}
