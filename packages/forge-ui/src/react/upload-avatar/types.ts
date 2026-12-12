import type {
  UploadBaseProps,
  UploadRejection,
} from '../../internal/file-selection/index.ts';

import type { UPLOAD_AVATAR_SHAPES } from './constants.ts';

export type UploadAvatarShape = (typeof UPLOAD_AVATAR_SHAPES)[number];

/** Text for the buttons, for translation. */
export interface UploadAvatarLabels {
  /** The button's text before an image is chosen, such as "Upload image". */
  choose: string;
  /** The button's text once an image is chosen, such as "Change". */
  change: string;
  /** The remove button's text, such as "Remove". */
  remove: string;
  /** The message for a file that wasn't added. */
  rejected: (rejections: UploadRejection[]) => string;
}

export interface UploadAvatarProps extends Omit<UploadBaseProps, 'multiple'> {
  /**
   * The preview's shape: `circle` for people, `square` for logos.
   * @default 'circle'
   */
  shape?: UploadAvatarShape | undefined;
  /**
   * The file types accepted.
   * @default 'image/*'
   */
  accept?: string | undefined;
  /** The buttons' text, for translation. Defaults to English. */
  labels?: Partial<UploadAvatarLabels> | undefined;
}
