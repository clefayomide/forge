import { render, screen } from '@testing-library/react';

import {
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { ModeToggle } from '../mode-toggle.tsx';
import { group, pressed, renderModeToggle } from './mode-toggle.mock.tsx';

afterEach(resetThemeEnvironment);

describe('mode toggle defaults', () => {
  it('renders a group named Theme with light, system and dark buttons', () => {
    mockSystemTheme(false);
    renderModeToggle();

    expect(group().getAttribute('aria-label')).toBe('Theme');
    expect(
      screen
        .getAllByRole('button')
        .map((button) => button.getAttribute('aria-label')),
    ).toEqual(['Light', 'System', 'Dark']);
  });

  it('presses the current theme', () => {
    mockSystemTheme(false);
    renderModeToggle({}, { defaultTheme: 'dark' });

    expect(pressed()).toEqual(['Dark']);
  });

  it('has the forge classes, the md size and no animation', () => {
    mockSystemTheme(false);
    renderModeToggle();

    expect(group().className).toBe('forge-mode-toggle');
    expect(group().dataset['size']).toBe('md');
    expect(group().hasAttribute('data-animation')).toBe(false);
    for (const button of screen.getAllByRole('button')) {
      expect(button.className).toBe('forge-mode-toggle-item');
      expect(button.hasAttribute('data-chosen')).toBe(false);
    }
  });

  it('shows decorative icons, named by the buttons', () => {
    mockSystemTheme(false);
    const { container } = renderModeToggle();
    const icons = [...container.querySelectorAll('svg')];

    expect(icons.map((icon) => icon.dataset['icon'])).toEqual([
      'LightMode',
      'SystemMode',
      'DarkMode',
    ]);
    for (const icon of icons) {
      expect(icon.getAttribute('aria-hidden')).toBe('true');
    }
  });

  it('throws a clear error outside a ThemeProvider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    expect(() => render(<ModeToggle />)).toThrow(
      'useTheme must be used inside a ThemeProvider.',
    );
  });
});
