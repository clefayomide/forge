import { describeRejections } from '../../internal/file-selection/index.ts';

import type { UploadLabels } from './types.ts';

/** How many file chips show before the rest are summed up as "+N more". */
export const DEFAULT_UPLOAD_MAX_CHIPS = 3;

/** The English text of the button and chips; translate it with `labels`. */
export const DEFAULT_UPLOAD_LABELS: UploadLabels = {
  choose: 'Choose file',
  chooseMultiple: 'Choose files',
  empty: 'No file chosen',
  remove: (name) => `Remove ${name}`,
  more: (count) => `+${count} more`,
  rejected: describeRejections,
};
