// Regenerates (or, with `check`, verifies) the API section of every
// component skill, and reports `/react` exports that have no skill.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { createApiSource } from '../api-docs/index.ts';
import { replaceBlocks } from '../api-markers/index.ts';

import type { GenerateOptions, GenerateResult } from './types.ts';

export const PACKAGE_DIR = join(import.meta.dirname, '../..');
const FORGE_UI = join(PACKAGE_DIR, '../forge-ui');

/** The real inputs: forge-ui's `/react` entry and this package's skills. */
export function defaultOptions(check: boolean): GenerateOptions {
  return {
    skillsDir: join(PACKAGE_DIR, 'skills'),
    source: createApiSource({
      tsconfigPath: join(FORGE_UI, 'tsconfig.lib.json'),
      entry: join(FORGE_UI, 'src/react/index.ts'),
    }),
    check,
  };
}

export function skillFiles(skillsDir: string): string[] {
  return readdirSync(skillsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => join(skillsDir, e.name, 'SKILL.md'))
    .sort();
}

export function generate(options: GenerateOptions): GenerateResult {
  const changed: string[] = [];
  const documented = new Set<string>();

  // replaceBlocks calls this once per API block, so the names are recorded
  // in the same pass that renders them (`Dialog.Root` documents `Dialog`).
  const render = (names: readonly string[]) => {
    for (const name of names) documented.add(name.split('.')[0] ?? name);

    return options.source.render(names);
  };

  for (const file of skillFiles(options.skillsDir)) {
    const text = readFileSync(file, 'utf8');
    let next: string;
    try {
      next = replaceBlocks(text, render);
    } catch (error) {
      throw new Error(`${file}: ${(error as Error).message}`, { cause: error });
    }

    if (next !== text) {
      changed.push(file);
      if (!options.check) writeFileSync(file, next);
    }
  }

  return {
    changed,
    undocumented: options.source.exportNames.filter((n) => !documented.has(n)),
  };
}
