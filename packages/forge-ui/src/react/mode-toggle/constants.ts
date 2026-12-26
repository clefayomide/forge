import type { ModeToggleLabels } from './types.ts';

// The allowed values of each ModeToggle prop. The union types in types.ts are
// derived from these tuples, and the tests and stories iterate over them.

/** The themes in display order: light and dark on the ends, system between. */
export const MODE_TOGGLE_OPTIONS = ['light', 'system', 'dark'] as const;

export const MODE_TOGGLE_SIZES = ['sm', 'md'] as const;

export const MODE_TOGGLE_ANIMATIONS = [
  'none',
  'spin',
  'fade',
  'circle-reveal',
  'slide',
] as const;

/** English defaults; pass `labels` to translate them. */
export const DEFAULT_MODE_TOGGLE_LABELS: ModeToggleLabels = {
  group: 'Theme',
  light: 'Light',
  system: 'System',
  dark: 'Dark',
};
