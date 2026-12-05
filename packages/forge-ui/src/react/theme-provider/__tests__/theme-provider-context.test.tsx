import { render } from '@testing-library/react';

import { ThemeProbe } from './theme-provider.mock.tsx';

describe('theme provider context', () => {
  it('throws a clear error when useTheme is used outside a ThemeProvider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    expect(() => render(<ThemeProbe />)).toThrow(
      'useTheme must be used inside a ThemeProvider.',
    );
  });
});
