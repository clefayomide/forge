import { parseFrontmatter } from '../index.ts';
import { valid } from './skill-frontmatter.mock.ts';

describe('skill frontmatter parsing', () => {
  it('reads fields and the body', () => {
    const parsed = parseFrontmatter(valid);

    expect(parsed?.fields.get('name')).toBe('forge-badge');
    expect(parsed?.body).toBe('\n# Badge\n');
  });

  it('returns undefined without frontmatter', () => {
    expect(parseFrontmatter('# Badge\n')).toBeUndefined();
  });
});
