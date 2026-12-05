import {
  blockStorage,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { isLocalStorage } from '../index.ts';

afterEach(resetThemeEnvironment);

describe('storage event area', () => {
  it('recognises localStorage', () => {
    expect(isLocalStorage(window.localStorage)).toBe(true);
  });

  it('rejects sessionStorage and a missing area', () => {
    expect(isLocalStorage(window.sessionStorage)).toBe(false);
    expect(isLocalStorage(null)).toBe(false);
  });

  it('returns false instead of throwing when storage is blocked', () => {
    const area = window.localStorage;
    blockStorage();

    expect(isLocalStorage(area)).toBe(false);
  });
});
