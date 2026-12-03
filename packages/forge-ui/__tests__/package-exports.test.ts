// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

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
      './styles.css',
    ]);
  });

  it.each([
    '../src/react/index.ts',
    '../src/react/button/index.ts',
    '../src/react/button-icon/index.ts',
    '../src/icons/index.ts',
    '../src/utils/index.ts',
  ])('loads %s', async (entry) => {
    await expect(import(entry)).resolves.toBeDefined();
  });
});
