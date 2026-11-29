export interface Frontmatter {
  readonly fields: ReadonlyMap<string, string>;
  /** Everything after the closing `---`. */
  readonly body: string;
}
