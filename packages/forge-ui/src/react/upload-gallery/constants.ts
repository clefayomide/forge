import { describeRejections } from '../../internal/file-selection/index.ts';

import type { UploadGalleryLabels } from './types.ts';

/** The English text of the add tile and thumbnails; translate it with `labels`. */
export const DEFAULT_UPLOAD_GALLERY_LABELS: UploadGalleryLabels = {
  add: 'Add images',
  remove: (name) => `Remove ${name}`,
  rejected: describeRejections,
};
