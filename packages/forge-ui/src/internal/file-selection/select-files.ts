import type { FileSelectionRules, UploadRejection } from './types.ts';

/** Whether a file matches an `accept` list: extensions, `type/*` or exact MIME types. */
export function matchesAccept(file: File, accept: string | undefined): boolean {
  const tokens = (accept ?? '')
    .split(',')
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0) return true;

  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  return tokens.some((token) => {
    if (token.startsWith('.')) return name.endsWith(token);
    if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1));

    return type === token;
  });
}

const sameFile = (a: File, b: File) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

/**
 * The files after adding `incoming` to `current`. With `multiple`, new
 * files are added (duplicates skipped, up to `maxFiles`); without it, the
 * first accepted file replaces the current one. Files that fail a rule are
 * returned as rejections; when nothing is accepted, the current files stay.
 */
export function selectFiles(
  current: File[],
  incoming: File[],
  rules: FileSelectionRules,
): { files: File[]; rejections: UploadRejection[] } {
  const base = rules.multiple ? current : [];
  const limit = rules.multiple
    ? (rules.maxFiles ?? Number.POSITIVE_INFINITY)
    : 1;
  const accepted: File[] = [];
  const rejections: UploadRejection[] = [];

  for (const file of incoming) {
    if (!matchesAccept(file, rules.accept)) {
      rejections.push({ file, reason: 'type' });
    } else if (rules.maxSize !== undefined && file.size > rules.maxSize) {
      rejections.push({ file, reason: 'size' });
    } else if ([...base, ...accepted].some((kept) => sameFile(kept, file))) {
      // Already chosen: skipped without a message.
    } else if (base.length + accepted.length >= limit) {
      rejections.push({ file, reason: 'count' });
    } else {
      accepted.push(file);
    }
  }

  if (!rules.multiple && accepted.length === 0) {
    return { files: current, rejections };
  }

  return { files: [...base, ...accepted], rejections };
}

/**
 * Keys for a list of files by name (counted, for files with the same name),
 * so a file keeps its element when another is removed and only new files
 * play the entrance animation.
 */
export function fileKeys(files: File[]): string[] {
  const seen = new Map<string, number>();

  return files.map(({ name }) => {
    const count = seen.get(name) ?? 0;
    seen.set(name, count + 1);

    return `${name}:${count}`;
  });
}
