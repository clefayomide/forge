// WCAG contrast for token values. Shared by the token tests and Storybook.
import {
  clampRgb,
  converter,
  displayable,
  parse,
  toGamut,
  wcagContrast,
  type Rgb,
} from 'culori';

import type { GamutMethod } from './types.ts';

const toRgb = converter('rgb');
const mapToSrgb = toGamut('rgb', 'oklch');

/**
 * Browsers differ on out-of-gamut colours: CSS Color 4 specifies gamut
 * mapping, while some engines clip. A pair only passes if it passes both.
 */
export const GAMUT_METHODS: readonly GamutMethod[] = ['map', 'clip'];

/** True when the value parses as a colour (shadows, sizes and fonts do not). */
export function isColor(value: string): boolean {
  return parse(value) !== undefined;
}

export function inSrgbGamut(value: string): boolean {
  const color = parse(value);
  return color !== undefined && displayable(color);
}

function toSrgb(value: string, method: GamutMethod): Rgb {
  const color = parse(value);

  if (color === undefined) throw new Error(`Not a colour: ${value}`);

  const rgb = method === 'map' ? mapToSrgb(color) : clampRgb(toRgb(color));

  return { ...rgb, mode: 'rgb' };
}

/** Alpha-composites `top` over an opaque `bottom`. */
function composite(top: Rgb, bottom: Rgb): Rgb {
  const a = top.alpha ?? 1;

  return {
    mode: 'rgb',
    r: top.r * a + bottom.r * (1 - a),
    g: top.g * a + bottom.g * (1 - a),
    b: top.b * a + bottom.b * (1 - a),
  };
}

/**
 * Contrast of `foreground` drawn on `background`, where a translucent
 * background is first composited over the page `backdrop`.
 */
export function contrastRatio(
  foreground: string,
  background: string,
  backdrop: string,
  method: GamutMethod,
): number {
  const page = { ...toSrgb(backdrop, method), alpha: 1 };
  const surface = composite(toSrgb(background, method), page);
  const text = composite(toSrgb(foreground, method), surface);

  return wcagContrast(text, surface);
}

/** The lower ratio of the two gamut methods. */
export function worstContrast(
  foreground: string,
  background: string,
  backdrop: string,
): number {
  return Math.min(
    ...GAMUT_METHODS.map((m) =>
      contrastRatio(foreground, background, backdrop, m),
    ),
  );
}
