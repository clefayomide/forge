// Types for the media-query helpers in index.ts.

export interface MediaRule {
  /** The rule's selector, with whitespace collapsed. */
  readonly selector: string;
  /** Its declarations, with whitespace collapsed. */
  readonly declarations: string;
}
