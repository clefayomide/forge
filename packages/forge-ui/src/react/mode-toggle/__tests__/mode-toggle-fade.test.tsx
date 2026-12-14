import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  mockSystemTheme,
  recordThemeSwitches,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { REVEAL_ATTRIBUTE } from '../reveal.ts';
import {
  isDark,
  mockViewTransition,
  pressed,
  removeViewTransition,
  renderModeToggle,
} from './mode-toggle.mock.tsx';

const root = document.documentElement;
const button = (name: string) => screen.getByRole('button', { name });

afterEach(() => {
  removeViewTransition();
  root.removeAttribute(REVEAL_ATTRIBUTE);
  root.removeAttribute('style');
  resetThemeEnvironment();
});

describe('mode toggle fade', () => {
  it('cross-fades into the new theme inside a view transition', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    const transition = mockViewTransition();
    renderModeToggle({ animation: 'fade' });
    const switches = recordThemeSwitches();

    await user.click(button('Dark'));

    expect(transition.start).toHaveBeenCalledTimes(1);
    expect(root.getAttribute(REVEAL_ATTRIBUTE)).toBe('fade');
    expect(root.style.getPropertyValue('--forge-mode-toggle-reveal-x')).toBe(
      '',
    );
    expect(switches()).toEqual(['switching on', 'dark', 'switching off']);
    expect(isDark()).toBe(true);
    expect(pressed()).toEqual(['Dark']);
  });

  it('cleans up when the fade finishes', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    const transition = mockViewTransition();
    renderModeToggle({ animation: 'fade' });

    await user.click(button('Dark'));
    await transition.finish();

    expect(root.hasAttribute(REVEAL_ATTRIBUTE)).toBe(false);
  });

  it('switches at once where view transitions are missing', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    renderModeToggle({ animation: 'fade' });

    await user.click(button('Dark'));

    expect(isDark()).toBe(true);
    expect(root.hasAttribute(REVEAL_ATTRIBUTE)).toBe(false);
  });
});
