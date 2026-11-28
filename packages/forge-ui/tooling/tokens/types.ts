// Types for the token parser in tokens.ts.

export type TokenMap = ReadonlyMap<string, string>;

export interface TokenSheet {
  /** Tokens declared on `:root` (light mode plus every mode-independent token). */
  readonly root: TokenMap;
  /** Tokens redefined on `.dark`. */
  readonly dark: TokenMap;
}

export interface ContrastPair {
  readonly foreground: string;
  readonly background: string;
  readonly min: number;
}
