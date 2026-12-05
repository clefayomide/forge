// @vitest-environment node
import { renderToString } from 'react-dom/server';

import { ThemeProvider } from '../theme-provider.tsx';
import { ThemeProbe } from './theme-provider.mock.tsx';

describe('theme provider server', () => {
  it('runs without a window', () => {
    expect(typeof window).toBe('undefined');
  });

  it('renders the theme as unknown, whatever the default', () => {
    const error = vi.spyOn(console, 'error');

    const html = renderToString(
      <ThemeProvider defaultTheme="dark">
        <ThemeProbe />
      </ThemeProvider>,
    );

    expect(html).toMatch(/data-testid="theme"[^>]*>unknown</);
    expect(html).toMatch(/data-testid="resolved-theme"[^>]*>unknown</);
    expect(html).not.toContain('aria-pressed="true"');
    // No warnings either, such as React 18's one for layout effects on the server.
    expect(error).not.toHaveBeenCalled();
  });
});
