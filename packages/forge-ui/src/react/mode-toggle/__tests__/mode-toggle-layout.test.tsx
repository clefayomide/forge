import {
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';

import { MODE_TOGGLE_SIZES } from '../constants.ts';
import { group, renderModeToggle } from './mode-toggle.mock.tsx';

afterEach(resetThemeEnvironment);

describe('mode toggle layout', () => {
  it.each(MODE_TOGGLE_SIZES)('renders data-size="%s"', (size) => {
    mockSystemTheme(false);
    renderModeToggle({ size });

    expect(group().dataset['size']).toBe(size);
  });

  it('is horizontal by default', () => {
    mockSystemTheme(false);
    renderModeToggle();

    expect(group().dataset['orientation']).toBe('horizontal');
  });

  it('stacks vertically with orientation="vertical"', () => {
    mockSystemTheme(false);
    renderModeToggle({ orientation: 'vertical' });

    expect(group().dataset['orientation']).toBe('vertical');
  });
});
