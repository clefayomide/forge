// Colours foundations page: generated from tokens.css, so new tokens appear
// automatically. Uses the same parser and contrast maths as the token tests.
import type { CSSProperties } from 'react';

import {
  inSrgbGamut,
  isColor,
  worstContrast,
} from '../../../tooling/contrast/index.ts';
import {
  discoverPairs,
  parseTokenSheet,
  resolveMode,
} from '../../../tooling/tokens/index.ts';
import type { ContrastPair } from '../../../tooling/tokens/types.ts';

import type { TokenSourceProps } from './types.ts';

const modes = ['light', 'dark'] as const;

const cell: CSSProperties = {
  padding: '0.5rem 0.75rem',
  borderBottom: '1px solid var(--forge-border)',
  textAlign: 'left',
  verticalAlign: 'middle',
};

const mono: CSSProperties = {
  fontFamily: 'var(--forge-font-mono)',
  fontSize: 'var(--forge-text-xs)',
};

function Swatch({ value }: { value: string }) {
  return (
    <span
      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
    >
      <span
        aria-hidden="true"
        style={{
          width: '2rem',
          height: '2rem',
          borderRadius: 'var(--forge-radius)',
          border: '1px solid var(--forge-border)',
          background: value,
          flexShrink: 0,
        }}
      />
      <code style={mono}>
        {value}
        {inSrgbGamut(value) ? '' : ' (outside sRGB)'}
      </code>
    </span>
  );
}

/** Every colour token with its light and dark value. */
export function ColorTokens({
  tokensCss,
}: Pick<TokenSourceProps, 'tokensCss'>) {
  const sheet = parseTokenSheet(tokensCss);
  const light = resolveMode(sheet, 'light');
  const dark = resolveMode(sheet, 'dark');
  const names = [...light].filter(([, v]) => isColor(v)).map(([n]) => n);

  return (
    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th style={cell}>Token</th>
          <th style={cell}>Light</th>
          <th style={cell}>Dark</th>
        </tr>
      </thead>
      <tbody>
        {names.map((name) => (
          <tr key={name}>
            <td style={cell}>
              <code style={mono}>{name}</code>
            </td>
            <td style={cell}>
              <Swatch value={light.get(name) ?? ''} />
            </td>
            <td style={cell}>
              <Swatch value={dark.get(name) ?? ''} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Contrast ratio of every checked pair in both modes, as the tests measure it. */
export function ContrastTable({ tokensCss, pairsJson }: TokenSourceProps) {
  const sheet = parseTokenSheet(tokensCss);
  const manifest = (JSON.parse(pairsJson) as { pairs: ContrastPair[] }).pairs;

  const rows = modes.flatMap((mode) => {
    const tokens = resolveMode(sheet, mode);
    const page = tokens.get('--forge-background') ?? '';

    return [...discoverPairs(tokens), ...manifest].map((pair) => {
      const fg = tokens.get(pair.foreground) ?? '';
      const bg = tokens.get(pair.background) ?? '';

      return { mode, pair, fg, bg, ratio: worstContrast(fg, bg, page) };
    });
  });

  return (
    <table style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th style={cell}>Mode</th>
          <th style={cell}>Sample</th>
          <th style={cell}>Pair</th>
          <th style={cell}>Ratio</th>
          <th style={cell}>Required</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ mode, pair, fg, bg, ratio }) => (
          <tr key={`${mode}-${pair.foreground}-${pair.background}`}>
            <td style={cell}>{mode}</td>
            <td style={cell}>
              <span
                style={{
                  display: 'inline-block',
                  padding: '0.25rem 0.5rem',
                  borderRadius: 'var(--forge-radius)',
                  background: bg,
                  color: fg,
                  fontWeight: 600,
                }}
              >
                Aa
              </span>
            </td>
            <td style={cell}>
              <code style={mono}>
                {pair.foreground} on {pair.background}
              </code>
            </td>
            <td style={{ ...cell, fontVariantNumeric: 'tabular-nums' }}>
              {ratio.toFixed(2)}:1 {ratio >= pair.min ? '✓' : '✗ fails'}
            </td>
            <td style={{ ...cell, fontVariantNumeric: 'tabular-nums' }}>
              {pair.min}:1
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
