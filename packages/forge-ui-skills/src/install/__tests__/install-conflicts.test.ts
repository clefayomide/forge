import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { install, SKILLS_DIR } from '../index.ts';
import { actionFor, skill, useTempProject } from './install.mock.ts';

const project = useTempProject();

describe('install conflicts', () => {
  it('skips a same-named folder it did not install, unless forced', async () => {
    project.write(`${skill('use-forge-ui')}SKILL.md`, 'my own skill\n');

    const report = await install(project.options);

    expect(actionFor(report, 'use-forge-ui')).toMatchObject({
      kind: 'skipped',
      reason: expect.stringContaining('not installed by forge-ui-skills'),
    });
    expect(project.read(`${skill('use-forge-ui')}SKILL.md`)).toBe(
      'my own skill\n',
    );

    const forced = await install({ ...project.options, force: true });

    expect(actionFor(forced, 'use-forge-ui')).toEqual({
      kind: 'updated',
      path: skill('use-forge-ui'),
    });
    expect(project.read(`${skill('use-forge-ui')}SKILL.md`)).not.toBe(
      'my own skill\n',
    );
  });

  it('skips a skill edited after install, unless forced', async () => {
    await install(project.options);
    project.write(`${skill('use-forge-ui')}notes.md`, 'local notes\n');

    const report = await install(project.options);

    expect(actionFor(report, 'use-forge-ui')).toMatchObject({
      kind: 'skipped',
      reason: expect.stringContaining('changed since it was installed'),
    });

    await install({ ...project.options, force: true });

    expect(
      existsSync(join(project.dir, skill('use-forge-ui'), 'notes.md')),
    ).toBe(false);
  });

  it('rewrites a stale marker when forced, even if the files already match', async () => {
    // A merge can leave the right SKILL.md with the other branch's marker:
    // the files match the source, but not the hashes the marker recorded.
    await install(project.options);
    const markerPath = `${skill('use-forge-ui')}.forge-ui-skills`;
    project.write(
      markerPath,
      project.read(markerPath).replace(/"[0-9a-f]{64}"/, `"${'0'.repeat(64)}"`),
    );

    expect(
      actionFor(await install(project.options), 'use-forge-ui'),
    ).toMatchObject({ kind: 'skipped' });

    const forced = await install({ ...project.options, force: true });

    expect(actionFor(forced, 'use-forge-ui')).toEqual({
      kind: 'updated',
      path: skill('use-forge-ui'),
    });
    expect(actionFor(await install(project.options), 'use-forge-ui')).toEqual({
      kind: 'unchanged',
      path: skill('use-forge-ui'),
    });
  });

  it('skips when a file has the skill folder’s name, even when forced', async () => {
    project.write(`${SKILLS_DIR}/use-forge-ui`, 'a file\n');

    const report = await install({ ...project.options, force: true });

    expect(actionFor(report, 'use-forge-ui')).toMatchObject({
      kind: 'skipped',
    });
    expect(project.read(`${SKILLS_DIR}/use-forge-ui`)).toBe('a file\n');
  });
});
