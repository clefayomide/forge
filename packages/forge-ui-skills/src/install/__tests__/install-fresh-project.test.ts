import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { renderSection } from '../../managed-section/index.js';
import { MARKER_FILE } from '../../skill-folder/index.js';

import { install } from '../index.js';
import {
  PACKAGE_DIR,
  RULES,
  SHIPPED,
  skill,
  useTempProject,
} from './install.mock.js';

const project = useTempProject();

describe('install into a fresh project', () => {
  it('creates the skills, the AGENTS.md section and CLAUDE.md', async () => {
    const report = await install(project.options);

    expect(report.actions).toEqual([
      ...SHIPPED.map((name) => ({ kind: 'created', path: skill(name) })),
      { kind: 'created', path: 'AGENTS.md' },
      { kind: 'created', path: 'CLAUDE.md' },
    ]);
    expect(project.read('AGENTS.md')).toBe(`${renderSection(RULES)}\n`);
    expect(project.read('CLAUDE.md')).toBe('@AGENTS.md\n');
    expect(project.read(`${skill('use-forge-ui')}SKILL.md`)).toBe(
      readFileSync(join(PACKAGE_DIR, 'skills/use-forge-ui/SKILL.md'), 'utf8'),
    );
    expect(
      existsSync(join(project.dir, skill('use-forge-ui'), MARKER_FILE)),
    ).toBe(true);
  });

  it('does not install contributor skills by default', async () => {
    await install(project.options);

    expect(existsSync(join(project.dir, skill('forge-add-component')))).toBe(
      false,
    );
  });

  it('is idempotent', async () => {
    await install(project.options);
    const before = project.snapshot();

    const report = await install(project.options);

    expect(report.actions.every((a) => a.kind === 'unchanged')).toBe(true);
    expect(project.snapshot()).toEqual(before);
  });

  it('writes nothing in dry-run mode but reports the same actions', async () => {
    const dry = await install({ ...project.options, dryRun: true });

    expect(readdirSync(project.dir)).toEqual([]);

    const real = await install(project.options);

    expect(dry.actions).toEqual(real.actions);
  });
});
