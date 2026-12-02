// The allowed values of each Button prop. The union types in types.ts are
// derived from these tuples, and the tests and stories iterate over them.
export const BUTTON_VARIANTS = [
  'primary',
  'secondary',
  'outline',
  'ghost',
  'destructive',
] as const;

export const BUTTON_SIZES = ['sm', 'md', 'lg'] as const;

export const BUTTON_ANIMATIONS = ['none', 'press', 'lift', 'shine'] as const;
