// The allowed values of each Input prop. The union types in types.ts are
// derived from these tuples, and the tests and stories iterate over them.
export const INPUT_SIZES = ['sm', 'md', 'lg'] as const;

export const INPUT_ANIMATIONS = ['none', 'ring', 'shake', 'glow'] as const;
