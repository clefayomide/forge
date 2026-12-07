// The allowed values of each Textarea prop. The union types in types.ts are
// derived from these tuples, and the tests and stories iterate over them.
// Sizes and animations are Input's (INPUT_SIZES, INPUT_ANIMATIONS).
export const TEXTAREA_RESIZES = ['vertical', 'none', 'auto'] as const;

/** Visible lines when `rows` isn't given (the browser's default is 2). */
export const DEFAULT_TEXTAREA_ROWS = 3;
