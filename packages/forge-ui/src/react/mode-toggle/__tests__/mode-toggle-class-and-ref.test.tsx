import { createRef } from 'react';

import {
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';
import { Flex } from '../../flex/index.ts';

import { group, renderModeToggle } from './mode-toggle.mock.tsx';

afterEach(resetThemeEnvironment);

describe('mode toggle className and ref', () => {
  it('appends a string className to the forge class', () => {
    mockSystemTheme(false);
    renderModeToggle({ className: 'end' });

    expect(group().className).toBe('forge-mode-toggle end');
  });

  it('calls a className function with the group state', () => {
    mockSystemTheme(false);
    renderModeToggle({
      disabled: true,
      className: (state) => (state.disabled ? 'muted' : ''),
    });

    expect(group().className).toBe('forge-mode-toggle muted');
  });

  it('forwards the ref to the group', () => {
    mockSystemTheme(false);
    const ref = createRef<HTMLDivElement>();
    renderModeToggle({ ref });

    expect(ref.current).toBe(group());
  });

  it('renders the group as another element', () => {
    mockSystemTheme(false);
    renderModeToggle({ render: <Flex render={<section />} /> });

    expect(group().tagName).toBe('SECTION');
    expect(group().classList.contains('forge-mode-toggle')).toBe(true);
  });
});
