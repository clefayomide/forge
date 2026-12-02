#!/usr/bin/env node
// Installer for Forge UI agent skills. Node built-ins only, so `npx` stays fast.
import { realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

import { install } from './install/index.ts';
import type { Action, InstallReport } from './install/types.ts';

export const USAGE = `Usage: forge-ui-skills [options]

Installs the Forge UI rules into AGENTS.md and the Forge UI skills into
.claude/skills/. Other skills and your own content are never changed.

Options:
  --dir <path>    Project root to install into (default: current directory)
  --dry-run       Show what would change without writing anything
  --force         Replace skill folders that were edited or not installed by Forge
  --contributor   Also install contributor skills (Forge monorepo only)
  -h, --help      Show this help
`;

/** Root of this package: `dist/cli.js` and `src/cli.ts` both sit one level down. */
export const PACKAGE_DIR = fileURLToPath(new URL('..', import.meta.url));

const LABELS: Record<Action['kind'], readonly [string, string]> = {
  created: ['created', 'would create'],
  updated: ['updated', 'would update'],
  unchanged: ['unchanged', 'unchanged'],
  skipped: ['skipped', 'would skip'],
};

export function formatReport(
  report: InstallReport,
  dir: string,
  dryRun: boolean,
): string {
  const lines = [
    `forge-ui-skills: ${dryRun ? 'dry run in' : 'installing into'} ${dir}`,
  ];

  const width = Math.max(
    ...report.actions.map((a) => LABELS[a.kind][dryRun ? 1 : 0].length),
  );

  for (const action of report.actions) {
    const label = LABELS[action.kind][dryRun ? 1 : 0].padEnd(width);
    const reason = action.reason === undefined ? '' : `  (${action.reason})`;
    lines.push(`  ${label}  ${action.path}${reason}`);
  }

  const counts = (['created', 'updated', 'unchanged', 'skipped'] as const)
    .map((kind) => {
      const n = report.actions.filter((a) => a.kind === kind).length;
      return `${n} ${kind}`;
    })
    .join(', ');

  lines.push('', `${dryRun ? 'Nothing was written. ' : ''}${counts}.`);

  for (const hint of report.hints) lines.push(`Hint: ${hint}`);

  return `${lines.join('\n')}\n`;
}

export async function run(
  argv: readonly string[],
  sourceDir: string = PACKAGE_DIR,
): Promise<number> {
  let values;
  try {
    ({ values } = parseArgs({
      args: [...argv],
      options: {
        dir: { type: 'string' },
        'dry-run': { type: 'boolean', default: false },
        force: { type: 'boolean', default: false },
        contributor: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false },
      },
      strict: true,
      allowPositionals: false,
    }));
  } catch (error) {
    process.stderr.write(`forge-ui-skills: ${(error as Error).message}\n\n`);
    process.stderr.write(USAGE);
    return 2;
  }
  if (values.help) {
    process.stdout.write(USAGE);
    return 0;
  }

  const dir = resolve(values.dir ?? process.cwd());
  try {
    const report = await install({
      dir,
      sourceDir,
      contributor: values.contributor,
      force: values.force,
      dryRun: values['dry-run'],
    });
    process.stdout.write(formatReport(report, dir, values['dry-run']));
    return 0;
  } catch (error) {
    process.stderr.write(`forge-ui-skills: ${(error as Error).message}\n`);
    return 1;
  }
}

/** True when this module is the process entry point (`node cli.js`, or via the npm bin shim). */
export function isEntryPoint(
  moduleUrl: string,
  entryPath: string | undefined,
): boolean {
  if (entryPath === undefined) return false;

  let resolved = entryPath;
  try {
    // npm links `bin` entries as symlinks, so compare against the real file.
    resolved = realpathSync(entryPath);
  } catch {
    // A missing path can't be this module; fall through to the plain comparison.
  }

  return moduleUrl === pathToFileURL(resolved).href;
}

if (isEntryPoint(import.meta.url, process.argv[1])) {
  process.exitCode = await run(process.argv.slice(2));
}
