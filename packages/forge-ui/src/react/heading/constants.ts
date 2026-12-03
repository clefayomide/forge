// The allowed values of each Heading prop. The union types in types.ts are
// derived from these tuples, and the tests and stories iterate over them.
export const HEADING_LEVELS = [1, 2, 3, 4, 5, 6] as const;

export const HEADING_SIZES = ['sm', 'md', 'lg', 'xl', '2xl'] as const;

export const HEADING_ANIMATIONS = [
  'none',
  'fade-in',
  'slide-up',
  'blur-in',
] as const;

/** The size each level gets when `size` isn't set. */
export const HEADING_DEFAULT_SIZES = {
  1: 'xl',
  2: 'lg',
  3: 'md',
  4: 'sm',
  5: 'sm',
  6: 'sm',
} as const satisfies Record<
  (typeof HEADING_LEVELS)[number],
  (typeof HEADING_SIZES)[number]
>;
