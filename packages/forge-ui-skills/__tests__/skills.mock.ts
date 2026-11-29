// Shared by the skills-*.test.ts files: every skill this package holds,
// shipped (skills/) and contributor-only (contributor/).
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { PACKAGE_DIR } from '../tooling/generate-api/index.ts';

export interface SkillEntry {
  readonly folder: string;
  readonly file: string;
}

export const skills: SkillEntry[] = ['skills', 'contributor'].flatMap((dir) =>
  readdirSync(join(PACKAGE_DIR, dir), { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => ({
      folder: e.name,
      file: join(PACKAGE_DIR, dir, e.name, 'SKILL.md'),
    })),
);
