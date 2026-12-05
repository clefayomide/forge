// @vitest-environment node
import { renderToString } from 'react-dom/server';

import { ThemeProvider } from '../../theme-provider/index.ts';

import { ModeToggle } from '../mode-toggle.tsx';

describe('mode toggle server', () => {
  it('renders with no button pressed, whatever the default', () => {
    const error = vi.spyOn(console, 'error');

    const html = renderToString(
      <ThemeProvider defaultTheme="dark">
        <ModeToggle />
      </ThemeProvider>,
    );

    expect(html).toContain('aria-label="Theme"');
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(3);
    expect(html).not.toContain('data-pressed');
    expect(error).not.toHaveBeenCalled();
  });
});
