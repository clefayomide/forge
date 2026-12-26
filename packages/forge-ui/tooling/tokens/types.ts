// Types for the token parser in index.ts.

export type TokenMap = ReadonlyMap<string, string>;

export interface ModeTokens {
  /** Tokens declared on `:root` (light mode plus every mode-independent token). */
  readonly root: TokenMap;
  /** Tokens redefined on `.dark`. */
  readonly dark: TokenMap;
}

export interface TokenSheet extends ModeTokens {
  /** Overrides inside `@media (prefers-contrast: more)`. */
  readonly contrastMore: ModeTokens;
}

/** The `prefers-contrast` setting a token set is resolved for. */
export type Contrast = 'no-preference' | 'more';

export interface ContrastPair {
  readonly foreground: string;
  readonly background: string;
  readonly min: number;
}
