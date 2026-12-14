import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  mockSystemTheme,
  recordThemeSwitches,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { ThemeProvider } from '../theme-provider.tsx';
import type { ThemeProviderProps } from '../types.ts';
import { ThemeProbe } from './theme-provider.mock.tsx';

afterEach(resetThemeEnvironment);

function renderProbe(props: Omit<ThemeProviderProps, 'children'> = {}) {
  render(
    <ThemeProvider {...props}>
      <ThemeProbe />
    </ThemeProvider>,
  );
}

describe('theme provider transitions', () => {
  it('turns transitions off only while the theme changes', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    renderProbe();
    const switches = recordThemeSwitches();

    await user.click(screen.getByRole('button', { name: 'dark' }));
    await user.click(screen.getByRole('button', { name: 'light' }));

    expect(switches()).toEqual([
      'switching on',
      'dark',
      'switching off',
      'switching on',
      'light',
      'switching off',
    ]);
  });

  it('turns transitions off when the OS theme changes under system', () => {
    const system = mockSystemTheme(false);
    renderProbe();
    const switches = recordThemeSwitches();

    act(() => system.set(true));

    expect(switches()).toEqual(['switching on', 'dark', 'switching off']);
  });

  it('leaves transitions on with disableTransitionOnChange={false}', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    renderProbe({ disableTransitionOnChange: false });
    const switches = recordThemeSwitches();

    await user.click(screen.getByRole('button', { name: 'dark' }));

    expect(switches()).toEqual(['dark']);
  });

  it('changes nothing when a choice resolves to the theme already shown', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    renderProbe({ defaultTheme: 'light' });
    const switches = recordThemeSwitches();

    await user.click(screen.getByRole('button', { name: 'system' }));

    expect(switches()).toEqual([]);
  });
});
