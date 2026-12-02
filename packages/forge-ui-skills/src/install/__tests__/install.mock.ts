// Shared by the install-*.test.ts files: a temp project per test, plus
// what the shared skills package and this package's sources look like.
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { SKILLS_DIR } from '../index.ts';
import type { InstallOptions, InstallReport } from '../types.ts';

export const PACKAGE_DIR = join(import.meta.dirname, '../../..');
export const SHIPPED = readdirSync(join(PACKAGE_DIR, 'skills')).sort();
export const RULES = readFileSync(join(PACKAGE_DIR, 'rules/AGENTS.md'), 'utf8');

/** What `npx @victorolorunfemi/shared-frontend-skills` leaves behind. */
export const SHARED = {
  'frontend-testing/SKILL.md': '---\nname: frontend-testing\n---\n# Testing\n',
  'git-commit/SKILL.md': '---\nname: git-commit\n---\n# Commits\n',
};

/** Report path of an installed skill folder. */
export const skill = (name: string) => `${SKILLS_DIR}/${name}/`;

/** The report's action for one skill folder, whatever order the skills install in. */
export const actionFor = (report: InstallReport, name: string) =>
  report.actions.find((action) => action.path === skill(name));

export interface TempProject {
  dir: string;
  options: InstallOptions;
  read(path: string): string;
  write(path: string, text: string): void;
  /** Every file under the project, with contents, for before/after comparisons. */
  snapshot(): Record<string, string>;
}

/** Creates a fresh, empty project directory before each test and removes it after. */
export function useTempProject(): TempProject {
  const project: TempProject = {
    dir: '',
    options: {
      dir: '',
      sourceDir: PACKAGE_DIR,
      contributor: false,
      force: false,
      dryRun: false,
    },
    read: (path) => readFileSync(join(project.dir, path), 'utf8'),
    write: (path, text) => {
      mkdirSync(join(project.dir, path, '..'), { recursive: true });
      writeFileSync(join(project.dir, path), text);
    },
    snapshot: () => {
      const files = readdirSync(project.dir, {
        recursive: true,
        withFileTypes: true,
      })
        .filter((e) => e.isFile())
        .map((e) => join(e.parentPath, e.name));

      return Object.fromEntries(files.map((f) => [f, readFileSync(f, 'utf8')]));
    },
  };

  beforeEach(() => {
    project.dir = mkdtempSync(join(tmpdir(), 'forge-install-'));
    project.options = { ...project.options, dir: project.dir };
  });
  afterEach(() => rmSync(project.dir, { recursive: true, force: true }));

  return project;
}
