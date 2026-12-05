import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  blockStorage,
  failStorageWrites,
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { ThemeProvider } from '../theme-provider.tsx';
import { isDark, ThemeProbe } from './theme-provider.mock.tsx';

afterEach(resetThemeEnvironment);

describe('theme provider storage', () => {
  it('starts on the saved theme', () => {
    mockSystemTheme(false);
    window.localStorage.setItem('forge-theme', 'dark');

    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('theme').textContent).toBe('dark');
    expect(isDark()).toBe(true);
  });

  it('falls back to defaultTheme for an unknown saved value', () => {
    mockSystemTheme(false);
    window.localStorage.setItem('forge-theme', 'blue');

    render(
      <ThemeProvider defaultTheme="light">
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('theme').textContent).toBe('light');
  });

  it('reads and writes its own storage key', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    window.localStorage.setItem('forge-theme', 'light');
    window.localStorage.setItem('app-theme', 'dark');

    render(
      <ThemeProvider storageKey="app-theme">
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('theme').textContent).toBe('dark');

    await user.click(screen.getByRole('button', { name: 'system' }));

    expect(window.localStorage.getItem('app-theme')).toBe('system');
    expect(window.localStorage.getItem('forge-theme')).toBe('light');
  });

  it('uses defaultTheme and still switches when storage is blocked', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    blockStorage();

    render(
      <ThemeProvider defaultTheme="light">
        <ThemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByTestId('theme').textContent).toBe('light');

    await user.click(screen.getByRole('button', { name: 'dark' }));

    expect(screen.getByTestId('theme').textContent).toBe('dark');
    expect(isDark()).toBe(true);
  });

  it('still switches when storage is full', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    failStorageWrites();

    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'dark' }));

    expect(screen.getByTestId('theme').textContent).toBe('dark');
    expect(isDark()).toBe(true);
  });
});
