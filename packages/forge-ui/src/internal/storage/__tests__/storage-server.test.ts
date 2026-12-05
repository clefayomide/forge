// @vitest-environment node
import { isStorageAvailable, readStorage, writeStorage } from '../index.ts';

describe('storage server', () => {
  it('runs without a window', () => {
    expect(typeof window).toBe('undefined');
  });

  it('reports storage as unavailable and never throws', () => {
    expect(isStorageAvailable()).toBe(false);
    expect(readStorage('forge-theme')).toBeNull();
    expect(writeStorage('forge-theme', 'dark')).toBe(false);
  });
});
