#!/usr/bin/env node
// Installer for Forge UI agent skills. Uses Node built-ins only; implemented in Phase 3.
import { realpathSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

export const USAGE = `Usage: forge-ui-skills [options]

Installs Forge UI agent skills into .claude/skills/ and updates AGENTS.md.

Options:
  -h, --help    Show this help
`;

export function run(argv: readonly string[]): number {
  const { values } = parseArgs({
    args: [...argv],
    options: { help: { type: 'boolean', short: 'h' } },
    strict: true,
  });
  if (values.help === true) {
    process.stdout.write(USAGE);
    return 0;
  }
  process.stderr.write(
    'forge-ui-skills: the installer is not implemented yet.\n',
  );
  return 1;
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
  process.exitCode = run(process.argv.slice(2));
}
