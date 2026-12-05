import { render } from '@testing-library/react';

import {
  blockStorage,
  failStorageWrites,
  mockSystemTheme,
  resetThemeEnvironment,
  runInlineScript,
} from '../../../../tooling/theme/index.ts';
import { getThemeScript } from '../../../theme-script/index.ts';

import { ThemeProvider } from '../theme-provider.tsx';
import type { ThemeConfig } from '../types.ts';
import { isDark } from './theme-provider.mock.tsx';

interface Scenario {
  saved: string | null;
  osDark: boolean;
  config: ThemeConfig;
  blocked?: boolean;
}

const scenarios: [string, Scenario][] = [
  ['nothing saved, light OS', { saved: null, osDark: false, config: {} }],
  ['nothing saved, dark OS', { saved: null, osDark: true, config: {} }],
  ['dark saved', { saved: 'dark', osDark: false, config: {} }],
  ['light saved, dark OS', { saved: 'light', osDark: true, config: {} }],
  ['system saved, dark OS', { saved: 'system', osDark: true, config: {} }],
  [
    'unknown value saved, dark default',
    { saved: 'blue', osDark: false, config: { defaultTheme: 'dark' } },
  ],
  [
    'storage blocked, dark OS',
    { saved: 'light', osDark: true, config: {}, blocked: true },
  ],
];

function prepare({ saved, osDark, blocked }: Scenario) {
  resetThemeEnvironment();
  mockSystemTheme(osDark);
  if (saved !== null) window.localStorage.setItem('forge-theme', saved);
  if (blocked) blockStorage();
}

afterEach(resetThemeEnvironment);

describe('theme provider script parity', () => {
  it.each(scenarios)('the script and the provider agree: %s', (_, scenario) => {
    prepare(scenario);
    runInlineScript(getThemeScript(scenario.config));
    const fromScript = isDark();

    prepare(scenario);
    const { unmount } = render(<ThemeProvider {...scenario.config} />);
    const fromProvider = isDark();
    unmount();

    expect(fromProvider).toBe(fromScript);
  });

  // A fresh module, so no earlier test has already confirmed storage works.
  it('the script and the provider agree: dark saved, storage full', async () => {
    vi.resetModules();
    const fresh = await import('../theme-provider.tsx');
    mockSystemTheme(false);
    window.localStorage.setItem('forge-theme', 'dark');
    failStorageWrites();

    runInlineScript(getThemeScript());
    expect(isDark()).toBe(true);

    render(<fresh.ThemeProvider />);

    expect(isDark()).toBe(true);
  });
});
