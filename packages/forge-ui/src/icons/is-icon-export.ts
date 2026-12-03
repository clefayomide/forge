import type { createIcon } from './create-icon.tsx';

/**
 * Whether an export of the `/icons` entry is an icon component (`AddIcon`), as
 * opposed to a helper such as `createIcon`. Used by the gallery and the tests.
 */
export function isIconExport<T>(
  entry: [string, T],
): entry is [string, Exclude<T, typeof createIcon>] {
  return /^[A-Z]\w*Icon$/.test(entry[0]);
}
