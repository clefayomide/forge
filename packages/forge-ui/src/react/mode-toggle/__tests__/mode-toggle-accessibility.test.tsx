import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import {
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';
import { Flex } from '../../flex/index.ts';
import { ThemeProvider } from '../../theme-provider/index.ts';

import { ModeToggle } from '../mode-toggle.tsx';

afterEach(resetThemeEnvironment);

describe('mode toggle accessibility', () => {
  it('has no axe violations in any size or state', async () => {
    mockSystemTheme(false);
    const { container } = render(
      <ThemeProvider>
        <Flex render={<main />} direction="column" gap="sm">
          <ModeToggle />
          <ModeToggle size="sm" animation="spin" />
          <ModeToggle disabled labels={{ group: 'Theme (locked)' }} />
        </Flex>
      </ThemeProvider>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
