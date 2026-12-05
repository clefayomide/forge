import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const srcDir = join(import.meta.dirname, '../src');

// Same rule as the build's `/react/<name>` entries: every folder in
// src/react with an index.ts. New components are picked up automatically.
const componentEntries = readdirSync(join(srcDir, 'react'), {
  withFileTypes: true,
})
  .filter(
    (entry) =>
      entry.isDirectory() &&
      existsSync(join(srcDir, 'react', entry.name, 'index.ts')),
  )
  .map((entry) => `react/${entry.name}/index.ts`)
  .sort();

/** Every source entry point the package exports, relative to `src`. */
export const SOURCE_ENTRIES = [
  'react/index.ts',
  ...componentEntries,
  'icons/index.ts',
  'utils/index.ts',
  'theme-script/index.ts',
];

export const SRC_DIR = srcDir;
