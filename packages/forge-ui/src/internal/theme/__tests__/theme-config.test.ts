import { parseTheme, resolveThemeConfig, THEMES } from '../index.ts';
import type { Theme } from '../index.ts';

describe('theme config', () => {
  it.each(THEMES)('parses the theme %s', (theme) => {
    expect(parseTheme(theme)).toBe(theme);
  });

  it.each([null, undefined, '', 'blue', 'Dark', 1])(
    'rejects %j as a theme',
    (value) => {
      expect(parseTheme(value)).toBeUndefined();
    },
  );

  it('defaults to the forge-theme key and the system theme', () => {
    expect(resolveThemeConfig({})).toEqual({
      storageKey: 'forge-theme',
      defaultTheme: 'system',
    });
  });

  it('keeps a custom key and default theme', () => {
    expect(
      resolveThemeConfig({ storageKey: 'app-theme', defaultTheme: 'dark' }),
    ).toEqual({ storageKey: 'app-theme', defaultTheme: 'dark' });
  });

  it('treats undefined settings as unset', () => {
    expect(
      resolveThemeConfig({ storageKey: undefined, defaultTheme: undefined }),
    ).toEqual({ storageKey: 'forge-theme', defaultTheme: 'system' });
  });

  it('throws on an empty storage key', () => {
    expect(() => resolveThemeConfig({ storageKey: '' })).toThrow(
      '`storageKey` must be a non-empty string',
    );
  });

  it('throws on an unknown default theme', () => {
    expect(() => resolveThemeConfig({ defaultTheme: 'blue' as Theme })).toThrow(
      '`defaultTheme` must be one of light, dark, system; got blue',
    );
  });
});
