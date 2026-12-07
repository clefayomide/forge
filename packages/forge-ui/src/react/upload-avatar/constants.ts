import { describeRejections } from '../../internal/file-selection/index.ts';

import type { UploadAvatarLabels } from './types.ts';

// The allowed values of each UploadAvatar prop. The union types in types.ts
// are derived from these tuples, and the tests and stories iterate over them.
export const UPLOAD_AVATAR_SHAPES = ['circle', 'square'] as const;

/** The English text of the buttons; translate it with `labels`. */
export const DEFAULT_UPLOAD_AVATAR_LABELS: UploadAvatarLabels = {
  choose: 'Upload image',
  change: 'Change',
  remove: 'Remove',
  rejected: describeRejections,
};
