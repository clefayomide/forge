// Shared by the tokens-*.test.ts files: the real tokens.css and pairs manifest.
import { readFileSync } from 'node:fs';

import { parseTokenSheet } from '../../../tooling/tokens/index.ts';
import type { ContrastPair } from '../../../tooling/tokens/types.ts';

const read = (file: string) =>
  readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

export const css = read('tokens.css');
export const sheet = parseTokenSheet(css);

export const manifest = JSON.parse(read('contrast-pairs.json')) as {
  pairs: ContrastPair[];
  contrastMore: ContrastPair[];
};

export const modes = ['light', 'dark'] as const;

export const contrasts = ['no-preference', 'more'] as const;
