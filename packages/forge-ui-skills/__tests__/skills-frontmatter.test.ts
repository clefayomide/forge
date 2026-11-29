import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { findBlocks } from '../tooling/api-markers/index.ts';
import { PACKAGE_DIR, skillFiles } from '../tooling/generate-api/index.ts';
import { validateSkill } from '../tooling/skill-frontmatter/index.ts';

import { skills } from './skills.mock.ts';

describe('skills frontmatter', () => {
  it('include the workflow skills', () => {
    expect(skills.map((s) => s.folder)).toEqual(
      expect.arrayContaining(['use-forge-ui', 'forge-add-component']),
    );
  });

  it.each(skills)(
    '$folder has valid frontmatter and length',
    ({ folder, file }) => {
      expect(validateSkill(folder, readFileSync(file, 'utf8'))).toEqual([]);
    },
  );

  // Contributor skills such as forge-add-component also start with `forge-`,
  // so the name alone can't keep them out of the published skills/ folder.
  it.each(
    skillFiles(join(PACKAGE_DIR, 'skills')).map((file) => ({
      folder: file.split(/[\\/]/).at(-2) ?? '',
      file,
    })),
  )(
    'ships $folder only if it is use-forge-ui or a component skill',
    ({ folder, file }) => {
      if (folder === 'use-forge-ui') return;

      expect(folder.startsWith('forge-'), 'named forge-<component>').toBe(true);
      expect(
        findBlocks(readFileSync(file, 'utf8')),
        'documents a component in an API block',
      ).not.toEqual([]);
    },
  );
});
