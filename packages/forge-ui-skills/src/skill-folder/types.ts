/** Files of a skill folder: posix relative path → contents. */
export type FileTree = ReadonlyMap<string, Buffer>;

/** Written as `.forge-ui-skills` inside every folder the installer owns. */
export interface FolderMarker {
  readonly package: string;
  readonly version: string;
  /** sha256 of each file as installed, so local edits can be detected. */
  readonly files: Readonly<Record<string, string>>;
}

export interface SyncOptions {
  readonly force: boolean;
  readonly dryRun: boolean;
  readonly packageName: string;
  readonly version: string;
}

export type SyncResult =
  | { readonly kind: 'created' | 'updated' | 'unchanged' }
  | { readonly kind: 'skipped'; readonly reason: string };
