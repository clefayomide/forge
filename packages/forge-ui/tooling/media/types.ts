// Types for the media-query helpers in index.ts.

export interface MediaRule {
  /** The rule's selector, with whitespace collapsed. */
  readonly selector: string;
  /** Its declarations, with whitespace collapsed. */
  readonly declarations: string;
}

export interface FlatRule extends MediaRule {
  /** The media queries around the rule, outermost first, without `@media`. */
  readonly media: readonly string[];
}
