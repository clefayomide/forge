// Spacing foundations page: generated from tokens.css, so a new step appears
// automatically. Each bar is drawn with the token itself.
import type { CSSProperties } from 'react';

import { parseTokenSheet } from '../../../tooling/tokens/index.ts';

import type { SpacingTokensProps } from './types.ts';

const cell: CSSProperties = {
  padding: 'var(--forge-space-2) var(--forge-space-3)',
  borderBottom: '1px solid var(--forge-border)',
  textAlign: 'left',
  verticalAlign: 'middle',
};

const mono: CSSProperties = {
  fontFamily: 'var(--forge-font-mono)',
  fontSize: 'var(--forge-text-xs)',
};

/** Pixels at the default 16px root font size, for reference. */
function toPixels(value: string): string {
  const rem = /^([\d.]+)rem$/.exec(value)?.[1];

  return rem === undefined ? '' : `${Number(rem) * 16}px`;
}

/** Every spacing token with its value and a bar of that length. */
export function SpacingTokens({ tokensCss }: SpacingTokensProps) {
  const steps = [...parseTokenSheet(tokensCss).root].filter(([name]) =>
    name.startsWith('--forge-space-'),
  );

  return (
    <table style={{ borderCollapse: 'collapse', inlineSize: '100%' }}>
      <thead>
        <tr>
          <th style={cell}>Token</th>
          <th style={cell}>Value</th>
          <th style={cell}>Size</th>
        </tr>
      </thead>
      <tbody>
        {steps.map(([name, value]) => (
          <tr key={name}>
            <td style={cell}>
              <code style={mono}>{name}</code>
            </td>
            <td style={cell}>
              <code style={mono}>
                {value} · {toPixels(value)}
              </code>
            </td>
            <td style={cell}>
              <span
                aria-hidden="true"
                data-space={name}
                style={{
                  display: 'block',
                  inlineSize: `var(${name})`,
                  blockSize: 'var(--forge-space-4)',
                  borderRadius: 'var(--forge-radius)',
                  background: 'var(--forge-brand)',
                }}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
