import {
  describeRejections,
  formatFileSize,
} from '../../internal/file-selection/index.ts';

import type { UploadDropzoneLabels } from './types.ts';

/** The English text of the drop area and list; translate it with `labels`. */
export const DEFAULT_UPLOAD_DROPZONE_LABELS: UploadDropzoneLabels = {
  prompt: 'Drop a file here, or click to browse',
  promptMultiple: 'Drop files here, or click to browse',
  remove: (name) => `Remove ${name}`,
  fileSize: formatFileSize,
  rejected: describeRejections,
};
