import { render, screen } from '@testing-library/react';
import { forwardRef, type AnchorHTMLAttributes } from 'react';

import { ButtonLink } from '../button-link.tsx';

// Stands in for a router link (Next.js `Link`, React Router `Link`): a
// component that renders an <a> and takes its own props.
const RouterLink = forwardRef<
  HTMLAnchorElement,
  AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }
>(function RouterLink({ to, ...props }, ref) {
  return <a {...props} ref={ref} href={to} data-router="" />;
});

describe('button link render', () => {
  it('renders through a router link and keeps the button styling', () => {
    render(
      <ButtonLink variant="outline" render={<RouterLink to="/settings" />}>
        Settings
      </ButtonLink>,
    );
    const link = screen.getByRole('link', { name: 'Settings' });

    expect(link.getAttribute('href')).toBe('/settings');
    expect(link.hasAttribute('data-router')).toBe(true);
    expect(link.className).toBe('forge-button forge-button-link');
    expect(link.dataset['variant']).toBe('outline');
  });

  it('passes the state to a render function', () => {
    render(
      <ButtonLink
        href="/"
        size="sm"
        render={(props, state) => <a {...props} data-from-state={state.size} />}
      >
        Home
      </ButtonLink>,
    );

    expect(screen.getByRole('link').dataset['fromState']).toBe('sm');
  });
});
