// Types for the bundle checks in index.ts.

export interface BundleContents {
  /** Forge files that put bytes in the bundle, relative to `dist/` (`react/text/text.js`). */
  readonly forgeFiles: readonly string[];
  /** Base UI parts that put bytes in the bundle (`button`, `use-render`), without the shared internals every part uses. */
  readonly baseUiParts: readonly string[];
}

export interface PublicExport {
  /** The export name, such as `Text`. */
  readonly name: string;
  /** The entry it comes from, relative to `dist/` (`react/text/index.js`). */
  readonly entry: string;
}

export interface ExpectedContents {
  /** Other component folders this one is built from (`button` for ButtonIcon). */
  readonly uses: readonly string[];
  /** The Base UI parts it is built on, sorted. */
  readonly baseUiParts: readonly string[];
  /** Forge icons it shows (`DarkModeIcon`), if any. */
  readonly icons?: readonly string[];
}
