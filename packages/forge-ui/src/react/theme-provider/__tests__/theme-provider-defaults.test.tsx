import { render, screen } from '@testing-library/react';

import {
  breakMatchMedia,
  mockSystemTheme,
  removeMatchMedia,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';
import { Text } from '../../text/index.ts';

import { ThemeProvider } from '../theme-provider.tsx';
import { isDark, ThemeProbe } from './theme-provider.mock.tsx';

afterEach(resetThemeEnvironment);

describe('theme provider defaults', () => {
  it('starts on system and follows a light OS', () => {
    mockSystemTheme(false);
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('theme').textContent).toBe('system');
    expect(screen.getByTestId('resolved-theme').textContent).toBe('light');
    expect(isDark()).toBe(false);
  });

  it('starts on system and follows a dark OS', () => {
    mockSystemTheme(true);
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('resolved-theme').textContent).toBe('dark');
    expect(isDark()).toBe(true);
  });

  it('starts on defaultTheme when nothing is saved', () => {
    mockSystemTheme(false);
    render(
      <ThemeProvider defaultTheme="dark">
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('theme').textContent).toBe('dark');
    expect(isDark()).toBe(true);
  });

  it('treats the OS as light when matchMedia is missing', () => {
    removeMatchMedia();
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('resolved-theme').textContent).toBe('light');
  });

  it('treats the OS as light when matchMedia throws', () => {
    breakMatchMedia();
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('resolved-theme').textContent).toBe('light');
  });

  it('offers every theme in order', () => {
    mockSystemTheme(false);
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(
      screen.getAllByRole('button').map((button) => button.textContent),
    ).toEqual(['light', 'dark', 'system']);
  });

  it('renders no element of its own', () => {
    mockSystemTheme(false);
    const { container } = render(
      <ThemeProvider>
        <Text>Only child</Text>
      </ThemeProvider>,
    );

    expect(container.children).toHaveLength(1);
    expect(container.firstElementChild?.tagName).toBe('P');
  });

  it('throws on an invalid config', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    expect(() => render(<ThemeProvider storageKey="" />)).toThrow(
      '`storageKey` must be a non-empty string',
    );
  });
});
