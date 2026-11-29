export interface ApiSourceOptions {
  /** tsconfig that compiles the library (forge-ui's tsconfig.lib.json). */
  readonly tsconfigPath: string;
  /** The public entry whose exports are documented (src/react/index.ts). */
  readonly entry: string;
}

export interface ApiSource {
  /** Runtime (value) exports of the entry; types are documented with their component. */
  readonly exportNames: readonly string[];
  /** Markdown API reference for the named exports, in the order given. */
  render(names: readonly string[]): string;
}
