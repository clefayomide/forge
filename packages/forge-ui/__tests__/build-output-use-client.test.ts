// @vitest-environment node
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  assertBuilt,
  componentEntries,
  DIST_DIR,
  PACKAGE_DIR,
} from '../tooling/bundle/index.ts';

import { componentModules } from './build-output.mock.ts';

assertBuilt();

const SRC_DIR = join(PACKAGE_DIR, 'src');

/** The directive must open the module; bundlers ignore it anywhere else. */
const isClientModule = (path: string) =>
  /^['"]use client['"]/.test(readFileSync(path, 'utf8').trimStart());

// Every source module that has a built counterpart in dist/.
const modules = readdirSync(SRC_DIR, { recursive: true, encoding: 'utf8' })
  .filter((path) => /\.tsx?$/.test(path))
  .filter((path) => !/(__tests__|\.stories\.|\.d\.ts$)/.test(path))
  .map((source) => ({ source, built: source.replace(/\.tsx?$/, '.js') }))
  .filter(({ built }) => existsSync(join(DIST_DIR, built)))
  .sort((a, b) => a.source.localeCompare(b.source));

describe('build output use client', () => {
  it('finds the client and server modules to check', () => {
    expect(modules.map(({ source }) => source)).toEqual(
      expect.arrayContaining([
        'react/text/text.tsx',
        'icons/add-icon.tsx',
        'utils/cn/index.ts',
      ]),
    );
  });

  it.each(modules)(
    '$built keeps the directive of $source, or its absence',
    ({ source, built }) => {
      expect(isClientModule(join(DIST_DIR, built))).toBe(
        isClientModule(join(SRC_DIR, source)),
      );
    },
  );

  it.each(componentEntries())(
    'the component behind %s is a client module',
    (entry) => {
      const folder = entry.split('/')[1] ?? '';

      for (const module of componentModules(folder)) {
        expect(isClientModule(join(DIST_DIR, 'react', folder, module))).toBe(
          true,
        );
      }
    },
  );
});
