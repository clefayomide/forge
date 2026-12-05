import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';
import { Button } from '../../button/index.ts';

import { ThemeProvider, useTheme } from '../theme-provider.tsx';
import type { Theme } from '../types.ts';
import { isDark, ThemeProbe } from './theme-provider.mock.tsx';

afterEach(resetThemeEnvironment);

function renderProbe() {
  render(
    <ThemeProvider>
      <ThemeProbe />
    </ThemeProvider>,
  );
}

describe('theme provider set theme', () => {
  it('switches to dark, saves it, and sets the class', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    renderProbe();

    await user.click(screen.getByRole('button', { name: 'dark' }));

    expect(screen.getByTestId('theme').textContent).toBe('dark');
    expect(screen.getByTestId('resolved-theme').textContent).toBe('dark');
    expect(isDark()).toBe(true);
    expect(window.localStorage.getItem('forge-theme')).toBe('dark');
  });

  it('switches back to light and removes the class', async () => {
    const user = userEvent.setup();
    mockSystemTheme(true);
    renderProbe();

    await user.click(screen.getByRole('button', { name: 'dark' }));
    await user.click(screen.getByRole('button', { name: 'light' }));

    expect(screen.getByTestId('resolved-theme').textContent).toBe('light');
    expect(isDark()).toBe(false);
    expect(window.localStorage.getItem('forge-theme')).toBe('light');
  });

  it('follows the OS after switching to system', async () => {
    const user = userEvent.setup();
    mockSystemTheme(true);
    renderProbe();

    await user.click(screen.getByRole('button', { name: 'light' }));
    await user.click(screen.getByRole('button', { name: 'system' }));

    expect(screen.getByTestId('theme').textContent).toBe('system');
    expect(screen.getByTestId('resolved-theme').textContent).toBe('dark');
    expect(isDark()).toBe(true);
  });

  it('ignores a value that is not a theme', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);

    function SetInvalid() {
      const { setTheme } = useTheme();

      return (
        <Button onClick={() => setTheme('blue' as Theme)}>Set blue</Button>
      );
    }

    render(
      <ThemeProvider defaultTheme="light">
        <ThemeProbe />
        <SetInvalid />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Set blue' }));

    expect(screen.getByTestId('theme').textContent).toBe('light');
    expect(window.localStorage.getItem('forge-theme')).toBeNull();
  });
});
