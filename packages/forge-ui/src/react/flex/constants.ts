// The allowed values of each Flex prop. The union types in types.ts are
// derived from these tuples, and the tests and stories iterate over them.
export const FLEX_DIRECTIONS = [
  'row',
  'column',
  'row-reverse',
  'column-reverse',
] as const;

export const FLEX_ALIGNS = [
  'stretch',
  'start',
  'center',
  'end',
  'baseline',
] as const;

export const FLEX_JUSTIFIES = ['start', 'center', 'end', 'between'] as const;
