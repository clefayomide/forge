import {
  cpSync,
  existsSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { install } from '../index.js';
import { PACKAGE_DIR, skill, useTempProject } from './install.mock.js';

const project = useTempProject();
let source: string;

/** A copy of this package's sources, so a test can simulate a newer release. */
beforeEach(() => {
  source = mkdtempSync(join(tmpdir(), 'forge-source-'));
  for (const path of ['package.json', 'rules', 'skills', 'contributor']) {
    cpSync(join(PACKAGE_DIR, path), join(source, path), { recursive: true });
  }
});

afterEach(() => rmSync(source, { recursive: true, force: true }));

describe('install upgrades and contributor skills', () => {
  it('updates installed skills and the managed section from a newer package', async () => {
    await install({ ...project.options, sourceDir: source });

    writeFileSync(join(source, 'skills/use-forge-ui/SKILL.md'), 'v2\n');
    writeFileSync(join(source, 'rules/AGENTS.md'), '# Forge v2\n');

    const report = await install({ ...project.options, sourceDir: source });

    expect(report.actions).toContainEqual({
      kind: 'updated',
      path: skill('use-forge-ui'),
    });
    expect(report.actions).toContainEqual({
      kind: 'updated',
      path: 'AGENTS.md',
    });
    expect(project.read(`${skill('use-forge-ui')}SKILL.md`)).toBe('v2\n');
  });

  it('installs contributor skills with --contributor', async () => {
    const report = await install({
      ...project.options,
      sourceDir: source,
      contributor: true,
    });

    expect(report.actions).toContainEqual({
      kind: 'created',
      path: skill('forge-add-component'),
    });
    expect(
      existsSync(
        join(
          project.dir,
          skill('forge-add-component'),
          'references/component-skill.md',
        ),
      ),
    ).toBe(true);
  });

  it('refuses --contributor when the package has no contributor skills (as published)', async () => {
    rmSync(join(source, 'contributor'), { recursive: true });

    await expect(
      install({ ...project.options, sourceDir: source, contributor: true }),
    ).rejects.toThrow(/only available when running from the Forge monorepo/);
  });
});
