import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { isDark, pressed, renderModeToggle } from './mode-toggle.mock.tsx';

afterEach(resetThemeEnvironment);

const button = (name: string) => screen.getByRole('button', { name });

describe('mode toggle interaction', () => {
  it('chooses, applies and saves a theme when clicked', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    renderModeToggle();

    await user.click(button('Dark'));

    expect(pressed()).toEqual(['Dark']);
    expect(isDark()).toBe(true);
    expect(window.localStorage.getItem('forge-theme')).toBe('dark');

    await user.click(button('Light'));

    expect(pressed()).toEqual(['Light']);
    expect(isDark()).toBe(false);
  });

  it('follows the OS when system is chosen', async () => {
    const user = userEvent.setup();
    mockSystemTheme(true);
    renderModeToggle({}, { defaultTheme: 'light' });

    await user.click(button('System'));

    expect(pressed()).toEqual(['System']);
    expect(isDark()).toBe(true);
  });

  it('keeps the theme pressed when it is clicked again', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    renderModeToggle({}, { defaultTheme: 'dark' });

    await user.click(button('Dark'));

    expect(pressed()).toEqual(['Dark']);
    expect(isDark()).toBe(true);
  });

  it('is reached with Tab, moved with the arrow keys and chosen with Enter and Space', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    renderModeToggle({}, { defaultTheme: 'light' });

    await user.tab();
    expect(document.activeElement).toBe(button('Light'));

    await user.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(button('System'));

    await user.keyboard('{ArrowRight}');
    await user.keyboard('{Enter}');
    expect(pressed()).toEqual(['Dark']);

    await user.keyboard('{ArrowLeft}{ArrowLeft}');
    await user.keyboard(' ');
    expect(pressed()).toEqual(['Light']);
  });

  it('ignores clicks when disabled', async () => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });
    mockSystemTheme(false);
    renderModeToggle({ disabled: true }, { defaultTheme: 'light' });

    await user.click(button('Dark'));

    expect(pressed()).toEqual(['Light']);
    expect(isDark()).toBe(false);
  });
});
