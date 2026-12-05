// @vitest-environment node
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { SOURCE_ENTRIES, SRC_DIR } from './package-exports.mock.ts';

const pkg = JSON.parse(
  readFileSync(
    fileURLToPath(new URL('../package.json', import.meta.url)),
    'utf8',
  ),
) as { exports: Record<string, unknown>; type: string };

describe('package exports', () => {
  it('is ESM-only and exposes the planned subpaths', () => {
    expect(pkg.type).toBe('module');
    expect(Object.keys(pkg.exports)).toEqual([
      './package.json',
      './react',
      './react/*',
      './icons',
      './utils',
      './theme-script',
      './styles.css',
    ]);
  });

  it('finds every component entry', () => {
    expect(SOURCE_ENTRIES).toEqual(
      expect.arrayContaining([
        'react/button/index.ts',
        'react/button-icon/index.ts',
        'react/button-link/index.ts',
      ]),
    );
  });

  it.each(SOURCE_ENTRIES)('loads %s', async (entry) => {
    await expect(import(join(SRC_DIR, entry))).resolves.toBeDefined();
  });
});
