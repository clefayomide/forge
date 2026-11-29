import type { ApiSource } from '../api-docs/types.ts';

export interface GenerateOptions {
  /** Folder holding one `<skill>/SKILL.md` per skill. */
  readonly skillsDir: string;
  readonly source: ApiSource;
  /** Report drift instead of writing. */
  readonly check: boolean;
}

export interface GenerateResult {
  /** Skill files whose API section changed (written, or out of date in check mode). */
  readonly changed: readonly string[];
  /** Runtime exports of `/react` that no skill's API marker names. */
  readonly undocumented: readonly string[];
}
