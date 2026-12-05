// Types for the theme test helpers in index.ts.

export interface SystemThemeControl {
  /** Switches the OS setting and notifies every listener, like a real `change` event. */
  set: (dark: boolean) => void;
  /** How many `change` listeners are attached, to check they are removed. */
  listenerCount: () => number;
}
