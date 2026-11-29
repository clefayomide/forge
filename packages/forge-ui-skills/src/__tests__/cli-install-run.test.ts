import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { run } from '../cli.js';
import { useCapturedOutput, useTempDir } from './cli.mock.js';

const io = useCapturedOutput();
const dir = useTempDir();

describe('cli install run', () => {
  it('dry-runs against --dir without writing', async () => {
    expect(await run(['--dir', dir.path, '--dry-run'])).toBe(0);
    expect(io.stdout()).toContain(`forge-ui-skills: dry run in ${dir.path}`);
    expect(io.stdout()).toContain('would create  .claude/skills/use-forge-ui/');
    expect(io.stdout()).toContain('Nothing was written.');
    expect(readdirSync(dir.path)).toEqual([]);
  });

  it('installs and reports counts', async () => {
    expect(await run(['--dir', dir.path])).toBe(0);
    expect(io.stdout()).toContain(`installing into ${dir.path}`);
    expect(io.stdout()).toMatch(
      /\d+ created, 0 updated, 0 unchanged, 0 skipped\./,
    );
  });

  it('exits 1 without creating anything when --dir does not exist', async () => {
    const missing = join(dir.path, 'my-ap');

    expect(await run(['--dir', missing])).toBe(1);
    expect(io.stderr()).toBe(`forge-ui-skills: ${missing} does not exist\n`);
    expect(existsSync(missing)).toBe(false);
  });

  it('exits 1 when --dir is a file', async () => {
    const file = join(dir.path, 'AGENTS.md');
    writeFileSync(file, '');

    expect(await run(['--dir', file])).toBe(1);
    expect(io.stderr()).toBe(`forge-ui-skills: ${file} is not a directory\n`);
  });

  it('exits 1 with a message when the install cannot run', async () => {
    // An empty source directory has no package.json, rules or skills.
    expect(await run(['--dir', dir.path, '--contributor'], dir.path)).toBe(1);
    expect(io.stderr()).toMatch(/^forge-ui-skills: /);
  });
});
