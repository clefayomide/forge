// The allowed values of each Text prop. The union types in types.ts are
// derived from these tuples, and the tests and stories iterate over them.
export const TEXT_SIZES = ['xs', 'sm', 'md', 'lg'] as const;

export const TEXT_TONES = ['default', 'muted'] as const;

export const TEXT_ANIMATIONS = [
  'none',
  'fade-in',
  'slide-up',
  'blur-in',
] as const;
