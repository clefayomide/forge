// The allowed values of each Grid prop. The union types in types.ts are
// derived from these tuples, and the tests and stories iterate over them.
export const GRID_COLUMNS = [
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  'auto',
] as const;

export const GRID_ALIGNS = [
  'stretch',
  'start',
  'center',
  'end',
  'baseline',
] as const;

export const GRID_JUSTIFIES = ['stretch', 'start', 'center', 'end'] as const;
