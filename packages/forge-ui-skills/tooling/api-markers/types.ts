/** A generated API section in a SKILL.md. */
export interface ApiBlock {
  /** Exports named on the start marker, e.g. `['Dialog.Root', 'Dialog.Popup']`. */
  readonly names: readonly string[];
  /** Offset of the start marker. */
  readonly start: number;
  /** Offset just past the end marker. */
  readonly end: number;
}
