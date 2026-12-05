// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  assertBuilt,
  bundle,
  DIST_DIR,
  externalImports,
} from '../tooling/bundle/index.ts';

assertBuilt();

// `/theme-script` is rendered by server layouts (Next.js app router), so it
// must stay a plain module: no 'use client', and nothing from React.
const entry = `export { getThemeScript } from './dist/theme-script/index.js';`;

describe('build output theme script', () => {
  it('has no client modules', () => {
    const modules = readdirSync(join(DIST_DIR, 'theme-script')).filter((file) =>
      file.endsWith('.js'),
    );

    expect(modules.length).toBeGreaterThan(0);
    for (const module of modules) {
      expect(
        readFileSync(join(DIST_DIR, 'theme-script', module), 'utf8'),
      ).not.toMatch(/^\s*['"]use client['"]/);
    }
  });

  it('imports no React, Base UI or other package', async () => {
    expect(await externalImports(entry)).toEqual([]);
  });

  it('bundles only its own files and the shared theme settings', async () => {
    const { forgeFiles, baseUiParts } = await bundle(entry);

    expect(
      forgeFiles.filter(
        (file) =>
          !file.startsWith('theme-script/') &&
          !file.startsWith('internal/theme/'),
      ),
    ).toEqual([]);
    expect(baseUiParts).toEqual([]);
  });

  it('is dropped when unused', async () => {
    const contents = await bundle(`
      import { getThemeScript } from './dist/theme-script/index.js';
      export const unused = 1;
    `);

    expect(contents).toEqual({ forgeFiles: [], baseUiParts: [] });
  });
});
