import type { ToggleGroup } from '@base-ui/react/toggle-group';

import type { Theme } from '../theme-provider/index.ts';

import type { MODE_TOGGLE_ANIMATIONS, MODE_TOGGLE_SIZES } from './constants.ts';

export type ModeToggleSize = (typeof MODE_TOGGLE_SIZES)[number];

export type ModeToggleAnimation = (typeof MODE_TOGGLE_ANIMATIONS)[number];

/** The state passed to `className` and `render` functions. */
export type ModeToggleState = ToggleGroup.State;

/** The accessible names of the group and of each button. */
export interface ModeToggleLabels {
  /** Names the group of buttons. */
  group: string;
  light: string;
  system: string;
  dark: string;
}

export interface ModeToggleProps extends Omit<
  ToggleGroup.Props<Theme>,
  'ref' | 'children' | 'value' | 'defaultValue' | 'onValueChange' | 'multiple'
> {
  /**
   * Height of the group and size of each button.
   * @default 'md'
   */
  size?: ModeToggleSize | undefined;
  /**
   * Opt-in motion: `spin` turns the icon of the theme just chosen; `fade`
   * cross-fades the page into the new theme; `circle-reveal` reveals the new
   * theme in a circle growing from the button; `slide` moves the pressed
   * fill from button to button. `fade` and `circle-reveal` need view
   * transitions (elsewhere the theme switches at once). Under
   * `prefers-reduced-motion`, `spin` stops, `circle-reveal` becomes a fade,
   * and `slide` fades the fill in place.
   * @default 'none'
   */
  animation?: ModeToggleAnimation | undefined;
  /**
   * Accessible names, to translate the English defaults ("Theme", "Light",
   * "System", "Dark"). Any you leave out keep their default.
   */
  labels?: Partial<ModeToggleLabels> | undefined;
}
