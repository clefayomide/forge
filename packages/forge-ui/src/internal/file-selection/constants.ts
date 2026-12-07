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

const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'];

/** A file size such as "1.2 MB" (powers of 1000, as macOS and phones show them). */
export function formatFileSize(bytes: number): string {
  let value = bytes;
  let unit = 0;
  while (value >= 1000 && unit < UNITS.length - 1) {
    value /= 1000;
    unit += 1;
  }

  return `${unit === 0 ? value : Number(value.toFixed(1))} ${UNITS[unit]}`;
}
