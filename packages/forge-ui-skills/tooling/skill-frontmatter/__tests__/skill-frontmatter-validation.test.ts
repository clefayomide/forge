import { MAX_LINES, validateSkill } from '../index.ts';
import { valid } from './skill-frontmatter.mock.ts';

describe('skill validation', () => {
  it('accepts a valid skill', () => {
    expect(validateSkill('forge-badge', valid)).toEqual([]);
  });

  it.each([
    ['a name that differs from the folder', 'forge-chip', valid, 'must match'],
    [
      'an invalid name',
      'Forge--Badge',
      valid.replace('forge-badge', 'Forge--Badge'),
      'lowercase',
    ],
    [
      'a description that is not a trigger',
      'forge-badge',
      valid.replace('Use when', 'Shows'),
      'Use when',
    ],
    [
      'an unknown field',
      'forge-badge',
      valid.replace('---\n\n', 'tier: simple\n---\n\n'),
      'unknown',
    ],
    ['missing frontmatter', 'forge-badge', '# Badge\n', 'missing'],
    [
      'an empty description',
      'forge-badge',
      valid.replace(/description: .*/, 'description:'),
      '1-1024',
    ],
    [
      'too many lines',
      'forge-badge',
      valid + 'line\n'.repeat(MAX_LINES),
      'lines',
    ],
  ])('rejects %s', (_label, folder, text, message) => {
    expect(validateSkill(folder, text).join('\n')).toContain(message);
  });
});
