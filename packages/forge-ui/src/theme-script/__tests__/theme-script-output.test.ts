import { getThemeScript } from '../index.ts';
import type { Theme } from '../index.ts';

describe('theme script output', () => {
  it('calls the script with the default key and theme', () => {
    expect(getThemeScript()).toContain(
      '("forge-theme","system",["light","dark","system"],"dark","(prefers-color-scheme: dark)");',
    );
  });

  it('uses the config it is given', () => {
    expect(
      getThemeScript({ storageKey: 'app-theme', defaultTheme: 'dark' }),
    ).toContain('("app-theme","dark",');
  });

  it('is one self-invoking expression on a single line', () => {
    const script = getThemeScript();

    expect(script).toMatch(/^\(function \(.*\}\)\(.*\);$/);
    expect(script).not.toContain('\n');
  });

  it('escapes < so a value cannot close the script tag', () => {
    const script = getThemeScript({ storageKey: '</script><script>alert(1)' });

    expect(script).not.toContain('<');
    expect(script).toContain('"\\u003c/script>\\u003cscript>alert(1)"');
  });

  it('throws on an invalid config, like ThemeProvider', () => {
    expect(() => getThemeScript({ storageKey: '' })).toThrow(TypeError);
    expect(() => getThemeScript({ defaultTheme: 'blue' as Theme })).toThrow(
      TypeError,
    );
  });
});
