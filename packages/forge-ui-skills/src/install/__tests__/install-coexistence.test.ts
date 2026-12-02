import { renderSection } from '../../managed-section/index.ts';

import { install, SKILLS_DIR } from '../index.ts';
import { RULES, SHARED, useTempProject } from './install.mock.ts';

const project = useTempProject();

beforeEach(() => {
  for (const [path, text] of Object.entries(SHARED)) {
    project.write(`${SKILLS_DIR}/${path}`, text);
  }
  project.write('AGENTS.md', '# Team rules\n\n- Prefer small PRs.\n');
  project.write('CLAUDE.md', '# Claude\n\nUse pnpm.\n');
});

describe('install alongside the shared skills and the user’s files', () => {
  it('never changes the shared skills or the user’s own text', async () => {
    const report = await install({ ...project.options, force: true });

    for (const [path, text] of Object.entries(SHARED)) {
      expect(project.read(`${SKILLS_DIR}/${path}`)).toBe(text);
    }

    expect(project.read('AGENTS.md')).toBe(
      `# Team rules\n\n- Prefer small PRs.\n\n${renderSection(RULES)}\n`,
    );
    expect(project.read('CLAUDE.md')).toBe('# Claude\n\nUse pnpm.\n');
    expect(report.actions).toContainEqual({
      kind: 'skipped',
      path: 'CLAUDE.md',
      reason: 'it already exists and is left as is',
    });
    expect(report.hints).toEqual([
      'Add a line "@AGENTS.md" to CLAUDE.md so Claude Code loads the Forge UI rules.',
    ]);
  });

  it('leaves a CLAUDE.md that already imports AGENTS.md alone, without a hint', async () => {
    project.write('CLAUDE.md', '# Claude\n@AGENTS.md\n');

    const report = await install(project.options);

    expect(report.actions).toContainEqual({
      kind: 'unchanged',
      path: 'CLAUDE.md',
    });
    expect(report.hints).toEqual([]);
  });

  it('reports the plan in a dry run and changes nothing', async () => {
    const before = project.snapshot();

    const report = await install({ ...project.options, dryRun: true });

    expect(project.snapshot()).toEqual(before);
    expect(report.actions).toContainEqual({
      kind: 'updated',
      path: 'AGENTS.md',
    });
  });

  it('skips AGENTS.md when its markers are malformed', async () => {
    project.write('AGENTS.md', '<!-- forge-ui-skills:start -->\nmine\n');

    const report = await install(project.options);

    expect(report.actions).toContainEqual(
      expect.objectContaining({ kind: 'skipped', path: 'AGENTS.md' }),
    );
    expect(project.read('AGENTS.md')).toBe(
      '<!-- forge-ui-skills:start -->\nmine\n',
    );
  });
});
