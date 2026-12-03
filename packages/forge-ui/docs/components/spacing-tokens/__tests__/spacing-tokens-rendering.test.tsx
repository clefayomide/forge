import { render, screen, within } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { SpacingTokens } from '../index.tsx';

// Read from disk: Vitest runs with `css: false`, which empties `?raw` CSS imports.
const tokensCss = readFileSync(
  join(import.meta.dirname, '../../../../src/styles/tokens.css'),
  'utf8',
);

describe('Spacing foundations page rendering', () => {
  it('lists every spacing token, generated from tokens.css', () => {
    render(<SpacingTokens tokensCss={tokensCss} />);
    const rows = within(screen.getByRole('table')).getAllByRole('row');

    // Header plus one row per step.
    expect(rows).toHaveLength(9);
    expect(screen.getByText('--forge-space-1')).toBeTruthy();
    expect(screen.getByText('0.25rem · 4px')).toBeTruthy();
    expect(screen.queryByText('--forge-radius')).toBeNull();
  });

  it('draws each bar with its own token', () => {
    const { container } = render(<SpacingTokens tokensCss={tokensCss} />);
    const bar = container.querySelector<HTMLElement>(
      '[data-space="--forge-space-8"]',
    );

    expect(bar?.style.inlineSize).toBe('var(--forge-space-8)');
  });
});
