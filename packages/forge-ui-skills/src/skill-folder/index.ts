// Installs one skill folder and records what it wrote, so later runs can
// tell Forge's own files apart from folders and edits that belong to others.
import { createHash } from 'node:crypto';
import {
  mkdir,
  readdir,
  readFile,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';

import type {
  FileTree,
  FolderMarker,
  SyncOptions,
  SyncResult,
} from './types.ts';

export const MARKER_FILE = '.forge-ui-skills';

/** Reads every file under `dir`, keyed by posix relative path. */
export async function readTree(dir: string): Promise<Map<string, Buffer>> {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  const files = new Map<string, Buffer>();

  for (const entry of entries.filter((e) => e.isFile())) {
    const path = join(entry.parentPath, entry.name);
    files.set(relative(dir, path).split(sep).join('/'), await readFile(path));
  }

  return new Map([...files].sort(([a], [b]) => a.localeCompare(b)));
}

function sha256(contents: Buffer): string {
  return createHash('sha256').update(contents).digest('hex');
}

function sameTree(a: FileTree, b: FileTree): boolean {
  if (a.size !== b.size) return false;

  for (const [path, contents] of a) {
    const other = b.get(path);
    if (!other?.equals(contents)) return false;
  }

  return true;
}

function parseMarker(contents: Buffer | undefined): FolderMarker | undefined {
  if (contents === undefined) return undefined;
  try {
    const value = JSON.parse(
      contents.toString('utf8'),
    ) as Partial<FolderMarker>;
    return typeof value.files === 'object' && value.files !== null
      ? (value as FolderMarker)
      : undefined;
  } catch {
    return undefined;
  }
}

/** True when the folder still holds exactly the files the marker recorded. */
function matchesMarker(files: FileTree, marker: FolderMarker): boolean {
  const recorded = Object.entries(marker.files);

  return (
    recorded.length === files.size &&
    recorded.every(([path, hash]) => {
      const contents = files.get(path);
      return contents !== undefined && sha256(contents) === hash;
    })
  );
}

async function kindOf(path: string): Promise<'missing' | 'dir' | 'other'> {
  try {
    return (await stat(path)).isDirectory() ? 'dir' : 'other';
  } catch {
    return 'missing';
  }
}

async function write(
  target: string,
  source: FileTree,
  options: SyncOptions,
): Promise<void> {
  const marker: FolderMarker = {
    package: options.packageName,
    version: options.version,
    files: Object.fromEntries(
      [...source].map(([path, contents]) => [path, sha256(contents)]),
    ),
  };

  await rm(target, { recursive: true, force: true });

  for (const [path, contents] of source) {
    const file = join(target, path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, contents);
  }

  await writeFile(
    join(target, MARKER_FILE),
    `${JSON.stringify(marker, null, 2)}\n`,
  );
}

/**
 * Brings `target` in line with `source`.
 * A folder without Forge's marker, or one whose files were edited after
 * install, is left alone unless `force` is set.
 */
export async function syncSkill(
  source: FileTree,
  target: string,
  options: SyncOptions,
): Promise<SyncResult> {
  const kind = await kindOf(target);

  if (kind === 'missing') {
    if (!options.dryRun) await write(target, source, options);

    return { kind: 'created' };
  }

  if (kind === 'other') {
    return { kind: 'skipped', reason: 'a file with this name already exists' };
  }

  const current = await readTree(target);
  const marker = parseMarker(current.get(MARKER_FILE));
  current.delete(MARKER_FILE);

  if (!options.force) {
    if (marker === undefined) {
      return {
        kind: 'skipped',
        reason: 'not installed by forge-ui-skills (use --force to replace it)',
      };
    }
    if (!matchesMarker(current, marker)) {
      return {
        kind: 'skipped',
        reason: 'changed since it was installed (use --force to overwrite)',
      };
    }
  }

  // A forced folder is rewritten even if its files match when its marker is
  // missing or stale (a merge can keep the other branch's marker), so later
  // runs can tell the folder is Forge's and unedited.
  if (
    marker !== undefined &&
    matchesMarker(current, marker) &&
    sameTree(current, source)
  ) {
    return { kind: 'unchanged' };
  }
  if (!options.dryRun) await write(target, source, options);

  return { kind: 'updated' };
}
