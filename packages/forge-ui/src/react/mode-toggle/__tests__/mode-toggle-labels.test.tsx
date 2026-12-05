import { screen } from '@testing-library/react';

import {
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { group, renderModeToggle } from './mode-toggle.mock.tsx';

afterEach(resetThemeEnvironment);

const names = () =>
  screen
    .getAllByRole('button')
    .map((button) => button.getAttribute('aria-label'));

describe('mode toggle labels', () => {
  it('uses translated labels', () => {
    mockSystemTheme(false);
    renderModeToggle({
      labels: {
        group: 'Thème',
        light: 'Clair',
        system: 'Système',
        dark: 'Sombre',
      },
    });

    expect(group().getAttribute('aria-label')).toBe('Thème');
    expect(names()).toEqual(['Clair', 'Système', 'Sombre']);
  });

  it('keeps the English default for labels left out', () => {
    mockSystemTheme(false);
    renderModeToggle({ labels: { dark: 'Night' } });

    expect(names()).toEqual(['Light', 'System', 'Night']);
  });

  it('lets aria-label name the group', () => {
    mockSystemTheme(false);
    renderModeToggle({ 'aria-label': 'Colour scheme' });

    expect(group().getAttribute('aria-label')).toBe('Colour scheme');
  });
});
