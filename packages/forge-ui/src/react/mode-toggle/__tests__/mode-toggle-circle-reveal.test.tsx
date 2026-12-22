import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  breakMatchMedia,
  mockSystemTheme,
  recordThemeSwitches,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { REVEAL_ATTRIBUTE, revealTheme } from '../reveal.ts';
import {
  isDark,
  mockViewTransition,
  preferReducedMotion,
  pressed,
  removeViewTransition,
  renderModeToggle,
} from './mode-toggle.mock.tsx';

const root = document.documentElement;
const button = (name: string) => screen.getByRole('button', { name });
const revealProperty = (name: string) =>
  root.style.getPropertyValue(`--forge-mode-toggle-reveal-${name}`);

afterEach(() => {
  removeViewTransition();
  root.removeAttribute(REVEAL_ATTRIBUTE);
  root.removeAttribute('style');
  resetThemeEnvironment();
});

describe('mode toggle circle reveal', () => {
  it('switches the theme inside a view transition', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    const transition = mockViewTransition();
    renderModeToggle({ animation: 'circle-reveal' });

    await user.click(button('Dark'));

    expect(transition.start).toHaveBeenCalledTimes(1);
    expect(isDark()).toBe(true);
    expect(pressed()).toEqual(['Dark']);
    expect(window.localStorage.getItem('forge-theme')).toBe('dark');
  });

  it('applies system as the OS setting inside the transition', async () => {
    const user = userEvent.setup();
    mockSystemTheme(true);
    const transition = mockViewTransition();
    renderModeToggle({ animation: 'circle-reveal' }, { defaultTheme: 'light' });

    let darkDuringUpdate: boolean | undefined;
    transition.start.mockImplementationOnce((update) => {
      update();
      darkDuringUpdate = isDark();
      return {
        finished: Promise.resolve(undefined),
      } as unknown as ViewTransition;
    });

    await user.click(button('System'));

    expect(darkDuringUpdate).toBe(true);
  });

  it('grows from the clicked button and cleans up when it finishes', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    const transition = mockViewTransition();
    renderModeToggle({ animation: 'circle-reveal' });
    vi.spyOn(button('Dark'), 'getBoundingClientRect').mockReturnValue(
      new DOMRect(100, 20, 40, 30),
    );

    await user.click(button('Dark'));

    expect(root.getAttribute(REVEAL_ATTRIBUTE)).toBe('circle-reveal');
    expect(revealProperty('x')).toBe('120px');
    expect(revealProperty('y')).toBe('35px');
    expect(Number.parseFloat(revealProperty('radius'))).toBeCloseTo(
      Math.hypot(window.innerWidth - 120, window.innerHeight - 35),
    );

    await transition.finish();

    expect(root.hasAttribute(REVEAL_ATTRIBUTE)).toBe(false);
    expect(revealProperty('x')).toBe('');
  });

  it('keeps the styles of a second reveal when the first finishes', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    mockViewTransition();
    renderModeToggle({ animation: 'circle-reveal' });

    // The first transition never finishes on its own; the second is still running.
    const first = mockViewTransition();
    await user.click(button('Dark'));
    const second = mockViewTransition();
    await user.click(button('Light'));
    await first.finish();

    expect(root.hasAttribute(REVEAL_ATTRIBUTE)).toBe(true);

    await second.finish();

    expect(root.hasAttribute(REVEAL_ATTRIBUTE)).toBe(false);
  });

  it('switches at once where view transitions are missing', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    renderModeToggle({ animation: 'circle-reveal' });

    await user.click(button('Dark'));

    expect(isDark()).toBe(true);
    expect(root.hasAttribute(REVEAL_ATTRIBUTE)).toBe(false);
  });

  it('keeps the view transition under reduced motion, where the CSS fades instead', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    preferReducedMotion();
    const transition = mockViewTransition();
    renderModeToggle({ animation: 'circle-reveal' });

    await user.click(button('Dark'));

    expect(transition.start).toHaveBeenCalledTimes(1);
    expect(root.getAttribute(REVEAL_ATTRIBUTE)).toBe('circle-reveal');
    expect(isDark()).toBe(true);
  });

  it('switches the class with transitions off, so the new snapshot is settled', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    mockViewTransition();
    renderModeToggle({ animation: 'circle-reveal' });
    const switches = recordThemeSwitches();

    await user.click(button('Dark'));

    expect(switches()).toEqual(['switching on', 'dark', 'switching off']);
  });

  it('switches at once when starting the transition throws', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    const transition = mockViewTransition();
    transition.start.mockImplementation(() => {
      throw new DOMException('Document is hidden', 'InvalidStateError');
    });
    renderModeToggle({ animation: 'circle-reveal' });

    await user.click(button('Dark'));

    expect(isDark()).toBe(true);
    expect(root.hasAttribute(REVEAL_ATTRIBUTE)).toBe(false);
  });

  it('uses no view transition for other animations', async () => {
    const user = userEvent.setup();
    mockSystemTheme(false);
    const transition = mockViewTransition();
    renderModeToggle({ animation: 'spin' });

    await user.click(button('Dark'));

    expect(transition.start).not.toHaveBeenCalled();
  });

  it('grows from the viewport centre when the event has no button', () => {
    mockSystemTheme(false);
    mockViewTransition();
    const apply = vi.fn();

    revealTheme('circle-reveal', 'dark', undefined, apply);

    expect(apply).toHaveBeenCalledTimes(1);
    expect(revealProperty('x')).toBe(`${window.innerWidth / 2}px`);
    expect(revealProperty('y')).toBe(`${window.innerHeight / 2}px`);
  });

  it('still reveals when matchMedia throws, treating the OS as light', () => {
    breakMatchMedia();
    const transition = mockViewTransition();

    revealTheme('circle-reveal', 'system', undefined, () => undefined);

    expect(transition.start).toHaveBeenCalledTimes(1);
    expect(isDark()).toBe(false);
  });
});
