import { formatReport } from '../cli.js';

describe('cli report format', () => {
  it('aligns labels and shows skip reasons, counts and hints', () => {
    const text = formatReport(
      {
        actions: [
          { kind: 'unchanged', path: 'AGENTS.md' },
          { kind: 'skipped', path: 'CLAUDE.md', reason: 'it already exists' },
        ],
        hints: ['Add a line.'],
      },
      '/app',
      false,
    );

    expect(text).toBe(
      [
        'forge-ui-skills: installing into /app',
        '  unchanged  AGENTS.md',
        '  skipped    CLAUDE.md  (it already exists)',
        '',
        '0 created, 0 updated, 1 unchanged, 1 skipped.',
        'Hint: Add a line.',
        '',
      ].join('\n'),
    );
  });

  it('uses "would" labels in a dry run', () => {
    const text = formatReport(
      { actions: [{ kind: 'created', path: 'CLAUDE.md' }], hints: [] },
      '/app',
      true,
    );

    expect(text).toContain('forge-ui-skills: dry run in /app');
    expect(text).toContain('  would create  CLAUDE.md');
    expect(text).toContain('Nothing was written. 1 created');
  });
});
