export type ActionKind = 'created' | 'updated' | 'unchanged' | 'skipped';

/** One line of the installer report. */
export interface Action {
  readonly kind: ActionKind;
  /** Path relative to the install directory, posix separators. */
  readonly path: string;
  readonly reason?: string;
}

export interface InstallOptions {
  /** Project root to install into. */
  readonly dir: string;
  /** Root of the forge-ui-skills package (holds rules/, skills/, contributor/). */
  readonly sourceDir: string;
  readonly contributor: boolean;
  readonly force: boolean;
  readonly dryRun: boolean;
}

export interface InstallReport {
  readonly actions: readonly Action[];
  /** Follow-up steps for the user, such as wiring an existing CLAUDE.md. */
  readonly hints: readonly string[];
}
