import { act, render, screen } from '@testing-library/react';
import { StrictMode } from 'react';

import {
  mockSystemTheme,
  resetThemeEnvironment,
  storageEventFromAnotherTab,
} from '../../../../tooling/theme/index.ts';

import { ThemeProvider } from '../theme-provider.tsx';
import { isDark, ThemeProbe } from './theme-provider.mock.tsx';

afterEach(resetThemeEnvironment);

function renderProbe(defaultTheme: 'light' | 'system' = 'system') {
  return render(
    <ThemeProvider defaultTheme={defaultTheme}>
      <ThemeProbe />
    </ThemeProvider>,
  );
}

describe('theme provider sync', () => {
  it('follows a theme chosen in another tab', () => {
    mockSystemTheme(false);
    renderProbe();

    act(() => {
      window.dispatchEvent(storageEventFromAnotherTab('forge-theme', 'dark'));
    });

    expect(screen.getByTestId('theme').textContent).toBe('dark');
    expect(isDark()).toBe(true);
  });

  it('ignores changes to other keys', () => {
    mockSystemTheme(false);
    renderProbe();

    act(() => {
      window.dispatchEvent(storageEventFromAnotherTab('other-key', 'dark'));
    });

    expect(screen.getByTestId('theme').textContent).toBe('system');
  });

  it('ignores sessionStorage changes from other frames', () => {
    mockSystemTheme(false);
    window.localStorage.setItem('forge-theme', 'dark');
    renderProbe('light');

    act(() => {
      window.dispatchEvent(
        storageEventFromAnotherTab('forge-theme', 'system', 'session'),
      );
    });
    expect(screen.getByTestId('theme').textContent).toBe('dark');

    act(() => {
      window.dispatchEvent(storageEventFromAnotherTab(null, null, 'session'));
    });
    expect(screen.getByTestId('theme').textContent).toBe('dark');
  });

  it('falls back to defaultTheme when another tab clears storage', () => {
    mockSystemTheme(false);
    window.localStorage.setItem('forge-theme', 'dark');
    renderProbe('light');

    act(() => {
      window.dispatchEvent(storageEventFromAnotherTab(null, null));
    });

    expect(screen.getByTestId('theme').textContent).toBe('light');
    expect(isDark()).toBe(false);
  });

  it('falls back to defaultTheme for an unknown value from another tab', () => {
    mockSystemTheme(false);
    window.localStorage.setItem('forge-theme', 'dark');
    renderProbe('light');

    act(() => {
      window.dispatchEvent(storageEventFromAnotherTab('forge-theme', 'blue'));
    });

    expect(screen.getByTestId('theme').textContent).toBe('light');
  });

  it('follows the OS switching while on system', () => {
    const system = mockSystemTheme(false);
    renderProbe();

    act(() => system.set(true));

    expect(screen.getByTestId('resolved-theme').textContent).toBe('dark');
    expect(isDark()).toBe(true);
  });

  it('ignores the OS switching while a theme is chosen', () => {
    const system = mockSystemTheme(false);
    renderProbe('light');

    act(() => system.set(true));

    expect(screen.getByTestId('resolved-theme').textContent).toBe('light');
    expect(isDark()).toBe(false);
  });

  it('removes its listeners on unmount, also under Strict Mode', () => {
    const system = mockSystemTheme(false);
    const add = vi.spyOn(window, 'addEventListener');
    const remove = vi.spyOn(window, 'removeEventListener');
    const storageCalls = (spy: typeof add) =>
      spy.mock.calls.filter(([type]) => type === 'storage').length;

    const { unmount } = render(
      <StrictMode>
        <ThemeProvider>
          <ThemeProbe />
        </ThemeProvider>
      </StrictMode>,
    );
    expect(system.listenerCount()).toBe(1);
    expect(storageCalls(add) - storageCalls(remove)).toBe(1);

    unmount();

    expect(system.listenerCount()).toBe(0);
    expect(storageCalls(add)).toBe(storageCalls(remove));
  });
});
