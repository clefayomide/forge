// The monorepo dogfoods the installer (--contributor). Refresh with:
//   node packages/forge-ui-skills/dist/cli.js --contributor
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { PACKAGE_DIR } from '../tooling/generate-api/index.ts';

import { skills } from './skills.mock.ts';

describe('skills installed in this repo', () => {
  it.each(skills)('the copy of $folder is current', ({ folder, file }) => {
    const installed = join(
      PACKAGE_DIR,
      '../../.claude/skills',
      folder,
      'SKILL.md',
    );

    expect(existsSync(installed), `${folder} is not installed`).toBe(true);
    expect(readFileSync(installed, 'utf8')).toBe(readFileSync(file, 'utf8'));
  });
});
