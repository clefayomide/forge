import { cn } from '../index.ts';

describe('cn class joining', () => {
  it('joins class names with single spaces', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c');
  });

  it('skips falsy values', () => {
    const active = false;

    expect(cn('a', active && 'b', null, undefined, '', 'c')).toBe('a c');
  });

  it('returns an empty string when nothing is passed', () => {
    expect(cn()).toBe('');
    expect(cn(false, null)).toBe('');
  });

  it('keeps duplicates, because it does not merge', () => {
    expect(cn('a', 'a')).toBe('a a');
  });
});
