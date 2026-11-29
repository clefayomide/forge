// Installs Forge UI's rules and skills into a project, alongside whatever
// the shared skills package (or the user) already put there.
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { mergeSection } from '../managed-section/index.js';
import { readTree, syncSkill } from '../skill-folder/index.js';

import type { Action, InstallOptions, InstallReport } from './types.js';

/** Same layout as @victorolorunfemi/shared-frontend-skills. */
export const SKILLS_DIR = '.claude/skills';
const CLAUDE_IMPORT = '@AGENTS.md';

async function readOptional(path: string): Promise<string | undefined> {
  try {
    return await readFile(path, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw error;
  }
}

async function listSkills(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });

  return entries
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
}

async function packageInfo(
  sourceDir: string,
): Promise<{ name: string; version: string }> {
  const json = JSON.parse(
    await readFile(join(sourceDir, 'package.json'), 'utf8'),
  ) as { name: string; version: string };

  return { name: json.name, version: json.version };
}

/** The folders whose skills get installed: skills/, plus contributor/ on request. */
async function sourceRoots(options: InstallOptions): Promise<string[]> {
  const roots = [join(options.sourceDir, 'skills')];

  if (!options.contributor) return roots;

  // contributor/ is not in the published package's `files`.
  const contributorDir = join(options.sourceDir, 'contributor');

  try {
    await readdir(contributorDir);
  } catch {
    throw new Error(
      '--contributor is only available when running from the Forge monorepo',
    );
  }

  return [...roots, contributorDir];
}

async function installSkills(
  options: InstallOptions,
  info: { name: string; version: string },
): Promise<Action[]> {
  const syncOptions = {
    force: options.force,
    dryRun: options.dryRun,
    packageName: info.name,
    version: info.version,
  };

  const actions: Action[] = [];

  for (const root of await sourceRoots(options)) {
    for (const name of await listSkills(root)) {
      const result = await syncSkill(
        await readTree(join(root, name)),
        join(options.dir, SKILLS_DIR, name),
        syncOptions,
      );

      actions.push({ ...result, path: `${SKILLS_DIR}/${name}/` });
    }
  }

  return actions;
}

async function installRules(options: InstallOptions): Promise<Action> {
  const path = join(options.dir, 'AGENTS.md');
  const body = await readFile(
    join(options.sourceDir, 'rules', 'AGENTS.md'),
    'utf8',
  );

  const result = mergeSection(await readOptional(path), body);

  if (result.kind === 'skipped') {
    return { kind: 'skipped', path: 'AGENTS.md', reason: result.reason };
  }

  if (result.kind !== 'unchanged' && !options.dryRun) {
    await writeFile(path, result.text);
  }

  return { kind: result.kind, path: 'AGENTS.md' };
}

async function installClaudeImport(
  options: InstallOptions,
): Promise<{ action: Action; hint?: string }> {
  const path = join(options.dir, 'CLAUDE.md');
  const existing = await readOptional(path);

  if (existing === undefined) {
    if (!options.dryRun) await writeFile(path, `${CLAUDE_IMPORT}\n`);

    return { action: { kind: 'created', path: 'CLAUDE.md' } };
  }

  if (existing.split(/\r?\n/).some((line) => line.trim() === CLAUDE_IMPORT)) {
    return { action: { kind: 'unchanged', path: 'CLAUDE.md' } };
  }

  return {
    action: {
      kind: 'skipped',
      path: 'CLAUDE.md',
      reason: 'it already exists and is left as is',
    },
    hint: `Add a line "${CLAUDE_IMPORT}" to CLAUDE.md so Claude Code loads the Forge UI rules.`,
  };
}

/** Fails early on a mistyped `--dir`, instead of creating a stray folder tree. */
async function assertProjectDir(dir: string): Promise<void> {
  let kind: 'dir' | 'other';
  try {
    kind = (await stat(dir)).isDirectory() ? 'dir' : 'other';
  } catch {
    throw new Error(`${dir} does not exist`);
  }

  if (kind === 'other') throw new Error(`${dir} is not a directory`);
}

/** Installs everything; in dry-run mode it reports the same actions without writing. */
export async function install(options: InstallOptions): Promise<InstallReport> {
  await assertProjectDir(options.dir);
  const info = await packageInfo(options.sourceDir);

  if (!options.dryRun) {
    await mkdir(join(options.dir, SKILLS_DIR), { recursive: true });
  }

  const skills = await installSkills(options, info);
  const rules = await installRules(options);
  const claude = await installClaudeImport(options);

  return {
    actions: [...skills, rules, claude.action],
    hints: claude.hint === undefined ? [] : [claude.hint],
  };
}
