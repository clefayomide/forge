import {
  blockStorage,
  breakMatchMedia,
  failStorageReads,
  mockSystemTheme,
  removeMatchMedia,
  resetThemeEnvironment,
  runInlineScript,
} from '../../../tooling/theme/index.ts';

import { getThemeScript } from '../index.ts';

const isDark = () => document.documentElement.classList.contains('dark');

afterEach(resetThemeEnvironment);

describe('theme script apply', () => {
  it('applies a saved dark theme', () => {
    mockSystemTheme(false);
    window.localStorage.setItem('forge-theme', 'dark');

    runInlineScript(getThemeScript());

    expect(isDark()).toBe(true);
  });

  it('removes the dark class for a saved light theme', () => {
    mockSystemTheme(true);
    document.documentElement.classList.add('dark');
    window.localStorage.setItem('forge-theme', 'light');

    runInlineScript(getThemeScript());

    expect(isDark()).toBe(false);
  });

  it.each([
    [true, true],
    [false, false],
  ])('follows the OS for system (OS dark: %s)', (osDark, expected) => {
    mockSystemTheme(osDark);
    window.localStorage.setItem('forge-theme', 'system');

    runInlineScript(getThemeScript());

    expect(isDark()).toBe(expected);
  });

  it('uses the default theme when nothing is saved', () => {
    mockSystemTheme(false);

    runInlineScript(getThemeScript({ defaultTheme: 'dark' }));

    expect(isDark()).toBe(true);
  });

  it('ignores an unknown saved value', () => {
    mockSystemTheme(false);
    window.localStorage.setItem('forge-theme', 'blue');

    runInlineScript(getThemeScript({ defaultTheme: 'dark' }));

    expect(isDark()).toBe(true);
  });

  it('reads its own storage key', () => {
    mockSystemTheme(false);
    window.localStorage.setItem('forge-theme', 'light');
    window.localStorage.setItem('app-theme', 'dark');

    runInlineScript(getThemeScript({ storageKey: 'app-theme' }));

    expect(isDark()).toBe(true);
  });

  it('uses the default theme without throwing when storage is blocked', () => {
    mockSystemTheme(true);
    blockStorage();

    expect(() => runInlineScript(getThemeScript())).not.toThrow();
    expect(isDark()).toBe(true);
  });

  it('uses the default theme without throwing when getItem throws', () => {
    mockSystemTheme(false);
    failStorageReads();

    expect(() =>
      runInlineScript(getThemeScript({ defaultTheme: 'dark' })),
    ).not.toThrow();
    expect(isDark()).toBe(true);
  });

  it('treats the OS as light when matchMedia is missing', () => {
    removeMatchMedia();
    document.documentElement.classList.add('dark');

    expect(() => runInlineScript(getThemeScript())).not.toThrow();
    expect(isDark()).toBe(false);
  });

  it('treats the OS as light when matchMedia throws', () => {
    breakMatchMedia();

    expect(() => runInlineScript(getThemeScript())).not.toThrow();
    expect(isDark()).toBe(false);
  });
});
