import { act, screen } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';

import {
  blockStorage,
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { ThemeProvider } from '../theme-provider.tsx';
import { isDark, ThemeProbe } from './theme-provider.mock.tsx';

let root: Root | undefined;
let container: HTMLElement | undefined;

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  resetThemeEnvironment();
});

const app = (
  <ThemeProvider>
    <ThemeProbe />
  </ThemeProvider>
);

/**
 * Renders `app` to HTML as a server would, before `setUpBrowser` runs, so the
 * server sees no saved theme and no OS setting. Then sets up the browser and
 * hydrates that markup. Returns the first line of every error React reported
 * or logged while hydrating. (Rendering to HTML here runs with a window, so
 * React 18 warns about layout effects; on a real server there is no window,
 * and the server test checks there are no warnings.)
 */
async function serverRenderThenHydrate(
  setUpBrowser: () => void,
): Promise<string[]> {
  container = document.createElement('div');
  container.innerHTML = renderToString(app);
  document.body.append(container);
  setUpBrowser();

  const errors: string[] = [];
  const record = (error: unknown) =>
    errors.push(String(error).split('\n')[0] ?? '');
  vi.spyOn(console, 'error').mockImplementation((message) => record(message));

  await act(async () => {
    root = hydrateRoot(container as HTMLElement, app, {
      onRecoverableError: record,
    });
  });

  return errors;
}

describe('theme provider hydration', () => {
  it('hydrates without errors, then shows the saved theme', async () => {
    const errors = await serverRenderThenHydrate(() => {
      mockSystemTheme(false);
      window.localStorage.setItem('forge-theme', 'dark');
    });

    expect(errors).toEqual([]);
    expect(screen.getByTestId('theme').textContent).toBe('dark');
    expect(
      screen.getByRole('button', { name: 'dark' }).getAttribute('aria-pressed'),
    ).toBe('true');
    expect(isDark()).toBe(true);
  });

  it('hydrates without errors, then follows a dark OS', async () => {
    const errors = await serverRenderThenHydrate(() => mockSystemTheme(true));

    expect(errors).toEqual([]);
    expect(screen.getByTestId('resolved-theme').textContent).toBe('dark');
    expect(isDark()).toBe(true);
  });

  it('hydrates without errors when storage is blocked', async () => {
    const errors = await serverRenderThenHydrate(() => {
      mockSystemTheme(false);
      blockStorage();
    });

    expect(errors).toEqual([]);
    expect(screen.getByTestId('theme').textContent).toBe('system');
    expect(screen.getByTestId('resolved-theme').textContent).toBe('light');
  });
});
