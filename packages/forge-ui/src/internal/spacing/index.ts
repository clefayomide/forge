// Named sizes for the spacing scale (`--forge-space-1` … `--forge-space-8`
// in tokens.css), plus `none`. Layout components take these for `gap`.
export const SPACE_SIZES = [
  'none',
  '2xs',
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
  '2xl',
  '3xl',
] as const;

/** The `--forge-space-*` step each size uses; `none` uses no token. */
export const SPACE_SIZE_STEPS = {
  none: 0,
  '2xs': 1,
  xs: 2,
  sm: 3,
  md: 4,
  lg: 5,
  xl: 6,
  '2xl': 7,
  '3xl': 8,
} as const;

export type { SpaceSize } from './types.ts';
