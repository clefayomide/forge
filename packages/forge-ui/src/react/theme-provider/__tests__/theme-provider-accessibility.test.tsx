import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import {
  mockSystemTheme,
  resetThemeEnvironment,
} from '../../../../tooling/theme/index.ts';
import { Flex } from '../../flex/index.ts';

import { ThemeProvider } from '../theme-provider.tsx';
import { ThemeProbe } from './theme-provider.mock.tsx';

afterEach(resetThemeEnvironment);

describe('theme provider accessibility', () => {
  it('has no axe violations around its children', async () => {
    mockSystemTheme(false);
    const { container } = render(
      <ThemeProvider>
        <Flex render={<main />}>
          <ThemeProbe />
        </Flex>
      </ThemeProvider>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
