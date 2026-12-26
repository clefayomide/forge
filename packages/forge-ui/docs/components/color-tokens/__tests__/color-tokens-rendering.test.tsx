import { render, screen, within } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ColorTokens, ContrastTable } from '../index.tsx';

// Read from disk: Vitest runs with `css: false`, which empties `?raw` CSS imports.
const read = (file: string) =>
  readFileSync(
    join(import.meta.dirname, '../../../../src/styles', file),
    'utf8',
  );

const tokensCss = read('tokens.css');
const pairsJson = read('contrast-pairs.json');

describe('Colors foundations page rendering', () => {
  it('lists every colour token, generated from tokens.css', () => {
    render(<ColorTokens tokensCss={tokensCss} />);
    const rows = within(screen.getByRole('table')).getAllByRole('row');

    // Header plus one row per colour token (23 in the starting set).
    expect(rows.length).toBeGreaterThanOrEqual(24);
    expect(screen.getByText('--forge-warning')).toBeTruthy();
    expect(screen.queryByText('--forge-radius')).toBeNull();
  });

  it('shows every checked pair in both modes, all passing', () => {
    render(<ContrastTable tokensCss={tokensCss} pairsJson={pairsJson} />);
    const rows = within(screen.getByRole('table')).getAllByRole('row');

    // 8 automatic + 8 declared pairs in light and dark (32), the same again
    // under more contrast plus its 6 stricter pairs (44), and the header.
    expect(rows).toHaveLength(77);
    expect(screen.getAllByText('light, more contrast').length).toBe(22);
    expect(screen.queryByText(/fails/)).toBeNull();
  });
});
