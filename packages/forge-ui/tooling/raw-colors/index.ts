// Finds raw colour values, which belong only in tokens.css.
import { colorsNamed } from 'culori';

import { stripComments } from '../tokens/index.js';

const HEX = /(?<![\w&])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi;
const COLOR_FUNCTION = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/gi;
const NAMED = new Set(Object.keys(colorsNamed).map((n) => n.toLowerCase()));
const DECLARATION = /(?:^|[;\s])((?:--)?[a-z][a-z0-9-]*)\s*:\s*([^;]+)/gi;
const STRING_LITERAL = /(['"`])((?:\\.|(?!\1)[^\\])*)\1/g;

/** Hex values and colour functions inside an arbitrary string. */
export function rawColorsInValue(value: string): string[] {
  return [
    ...[...value.matchAll(HEX)].map((m) => m[0]),
    ...[...value.matchAll(COLOR_FUNCTION)].map((m) => m[0]),
  ];
}

/** Raw colours in CSS declaration values, including named colours such as `red`. */
export function rawColorsInCss(css: string): string[] {
  const found: string[] = [];

  for (const segment of stripComments(css).split(/[{}]/)) {
    for (const [, , value] of segment.matchAll(DECLARATION)) {
      if (value === undefined) continue;

      found.push(...rawColorsInValue(value));

      for (const word of value.toLowerCase().split(/[^a-z]+/)) {
        if (NAMED.has(word)) found.push(word);
      }
    }
  }

  return found;
}

/** Raw colours inside string and template literals of TS/TSX source. */
export function rawColorsInScript(source: string): string[] {
  const found: string[] = [];

  for (const [, , text] of source.matchAll(STRING_LITERAL)) {
    if (text !== undefined) found.push(...rawColorsInValue(text));
  }

  return found;
}
