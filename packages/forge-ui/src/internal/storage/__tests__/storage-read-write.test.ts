import {
  blockStorage,
  failStorageReads,
  failStorageWrites,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { readStorage, writeStorage } from '../index.ts';

afterEach(resetThemeEnvironment);

describe('storage read write', () => {
  it('writes a value and reads it back', () => {
    expect(writeStorage('forge-test', 'dark')).toBe(true);

    expect(window.localStorage.getItem('forge-test')).toBe('dark');
    expect(readStorage('forge-test')).toBe('dark');
  });

  it('reads null for a missing key', () => {
    expect(readStorage('forge-missing')).toBeNull();
  });

  it('reads null instead of throwing when storage is blocked', () => {
    window.localStorage.setItem('forge-test', 'dark');
    blockStorage();

    expect(readStorage('forge-test')).toBeNull();
  });

  it('reads null instead of throwing when getItem throws', () => {
    window.localStorage.setItem('forge-test', 'dark');
    failStorageReads();

    expect(readStorage('forge-test')).toBeNull();
  });

  it('returns false instead of throwing when storage is blocked', () => {
    blockStorage();

    expect(writeStorage('forge-test', 'dark')).toBe(false);
  });

  it('returns false instead of throwing when storage is full', () => {
    failStorageWrites();

    expect(writeStorage('forge-test', 'dark')).toBe(false);
  });
});
