import type { UploadRejection, UploadRejectionReason } from './types.ts';

// The allowed values of the upload components' `animation` prop. The union
// type in types.ts is derived from this tuple, and the tests and stories
// iterate over it.
export const UPLOAD_ANIMATIONS = ['none', 'fade-in', 'slide-up'] as const;

const REASONS: Record<UploadRejectionReason, string> = {
  type: "this file type isn't accepted",
  size: "it's too large",
  count: 'the file limit is reached',
};

/** The English message for files that weren't added; translate it with `labels.rejected`. */
export function describeRejections(rejections: UploadRejection[]): string {
  const [first] = rejections;
  if (!first) return '';
  if (rejections.length > 1) return `${rejections.length} files weren't added.`;

  return `${first.file.name} wasn't added: ${REASONS[first.reason]}.`;
}
