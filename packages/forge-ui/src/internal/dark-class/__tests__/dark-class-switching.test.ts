import { recordThemeSwitches } from '../../../../tooling/theme/index.ts';
import { DARK_CLASS } from '../../theme/index.ts';

import { setDarkClass, THEME_SWITCHING_ATTRIBUTE } from '../index.ts';

const root = document.documentElement;

afterEach(() => {
  vi.restoreAllMocks();
  root.classList.remove(DARK_CLASS);
  root.removeAttribute(THEME_SWITCHING_ATTRIBUTE);
});

describe('dark class switching', () => {
  it('adds and removes the dark class', () => {
    setDarkClass(true, true);
    expect(root.classList.contains(DARK_CLASS)).toBe(true);

    setDarkClass(false, true);
    expect(root.classList.contains(DARK_CLASS)).toBe(false);
  });

  it('turns transitions off only while the class changes, applying the styles before turning them back on', () => {
    const switches = recordThemeSwitches();
    const styles = vi.spyOn(window, 'getComputedStyle');

    setDarkClass(true, true);

    expect(styles).toHaveBeenCalledWith(root);
    expect(root.hasAttribute(THEME_SWITCHING_ATTRIBUTE)).toBe(false);
    expect(switches()).toEqual(['switching on', 'dark', 'switching off']);
  });

  it('leaves transitions on when not instant', () => {
    const switches = recordThemeSwitches();

    setDarkClass(true, false);

    expect(switches()).toEqual(['dark']);
  });

  it('does nothing when the class is already right', () => {
    root.classList.add(DARK_CLASS);
    const switches = recordThemeSwitches();

    setDarkClass(true, true);

    expect(switches()).toEqual([]);
  });
});
