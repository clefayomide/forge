// Bundles the built package (dist/) the way a consumer's app would, for the
// build-output checks: what ends up in the bundle, and what is left out.
import { build } from 'esbuild';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import type { BundleContents, PublicExport } from './types.ts';

export const PACKAGE_DIR = join(import.meta.dirname, '../..');
export const DIST_DIR = join(PACKAGE_DIR, 'dist');

// Base UI code every part shares; it says nothing about which part was pulled in.
const SHARED_BASE_UI = new Set(['internals', 'utils', 'merge-props', 'types']);
const BASE_UI_PART = /node_modules\/@base-ui\/react\/(?:esm\/)?([^/]+)\//;

/** Throws a readable error when the package has not been built. */
export function assertBuilt(): void {
  if (!existsSync(join(DIST_DIR, 'react/index.js'))) {
    throw new Error('dist/ is missing: run `pnpm nx build forge-ui` first.');
  }
}

/**
 * Bundles `source` (ESM, imports relative to the package root) minified and
 * tree-shaken with React external, and lists the Forge files and Base UI parts
 * that contributed bytes. Files that were read but dropped are not listed.
 */
export async function bundle(source: string): Promise<BundleContents> {
  const result = await buildSource(source);
  const [output] = Object.values(result.metafile.outputs);
  const inputs = Object.entries(output?.inputs ?? {})
    .filter(([, input]) => input.bytesInOutput > 0)
    .map(([path]) => path);

  return {
    forgeFiles: inputs
      .filter((path) => path.startsWith('dist/'))
      .map((path) => path.slice('dist/'.length))
      .sort(),
    baseUiParts: [
      ...new Set(inputs.flatMap((path) => BASE_UI_PART.exec(path)?.[1] ?? [])),
    ]
      .filter((part) => !SHARED_BASE_UI.has(part))
      .sort(),
  };
}

/**
 * The packages `source` still imports after bundling, such as `react`: the
 * peers an app must provide for it. Empty when it needs none.
 */
export async function externalImports(source: string): Promise<string[]> {
  const result = await buildSource(source);
  const [output] = Object.values(result.metafile.outputs);

  return [
    ...new Set(
      (output?.imports ?? [])
        .filter((entry) => entry.external)
        .map((entry) => entry.path),
    ),
  ].sort();
}

function buildSource(source: string) {
  return build({
    stdin: { contents: source, resolveDir: PACKAGE_DIR, loader: 'js' },
    absWorkingDir: PACKAGE_DIR,
    bundle: true,
    minify: true,
    write: false,
    format: 'esm',
    platform: 'browser',
    external: ['react', 'react-dom'],
    metafile: true,
    logLevel: 'silent',
  });
}

/** Every value exported by a built entry (relative to `dist/`). */
export async function exportsOf(entry: string): Promise<PublicExport[]> {
  const module = (await import(
    pathToFileURL(join(DIST_DIR, entry)).href
  )) as Record<string, unknown>;

  return Object.keys(module)
    .sort()
    .map((name) => ({ name, entry }));
}

/** Every component's own entry: `react/<folder>/index.js`, one per folder in dist/react. */
export function componentEntries(): string[] {
  return readdirSync(join(DIST_DIR, 'react'), { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        existsSync(join(DIST_DIR, 'react', entry.name, 'index.js')),
    )
    .map((entry) => `react/${entry.name}/index.js`)
    .sort();
}
