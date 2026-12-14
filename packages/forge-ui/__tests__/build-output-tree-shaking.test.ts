// @vitest-environment node
import {
  assertBuilt,
  bundle,
  componentEntries,
  exportsOf,
} from '../tooling/bundle/index.ts';

import {
  COMPONENT_CONTENTS,
  componentModules,
  iconFileName,
} from './build-output.mock.ts';

assertBuilt();

const components = (
  await Promise.all(componentEntries().map(exportsOf))
).flat();
const icons = (await exportsOf('icons/index.js')).filter(({ name }) =>
  /^[A-Z]\w*Icon$/.test(name),
);

describe('build output tree-shaking', () => {
  it('knows what every component may bring in', () => {
    expect(components.map(({ name }) => name).sort()).toEqual(
      Object.keys(COMPONENT_CONTENTS).sort(),
    );
    expect(icons.length).toBeGreaterThan(0);
  });

  it.each(components)(
    '$name from the barrel bundles the same as from its subpath',
    async ({ name, entry }) => {
      const fromBarrel = await bundle(
        `export { ${name} } from './dist/react/index.js';`,
      );
      const fromSubpath = await bundle(
        `export { ${name} } from './dist/${entry}';`,
      );

      expect(fromBarrel).toEqual(fromSubpath);
    },
  );

  it.each(components)(
    '$name bundles only its own files and the parts it is built on',
    async ({ name, entry }) => {
      const expected = COMPONENT_CONTENTS[name];
      const { forgeFiles, baseUiParts } = await bundle(
        `export { ${name} } from './dist/${entry}';`,
      );
      const folder = entry.replace(/index\.js$/, '');
      const icons = expected?.icons ?? [];
      const allowed = [
        folder,
        ...(expected?.uses ?? []).map((used) => `react/${used}/`),
        ...icons.map((icon) => `icons/${iconFileName(icon)}.js`),
        ...(icons.length > 0 ? ['icons/create-icon.js'] : []),
        'internal/',
        'utils/',
      ];

      for (const module of componentModules(folder.split('/')[1] ?? '')) {
        expect(forgeFiles).toContain(`${folder}${module}`);
      }
      expect(
        forgeFiles.filter(
          (file) => !allowed.some((folder) => file.startsWith(folder)),
        ),
      ).toEqual([]);
      expect(baseUiParts).toEqual(expected?.baseUiParts);
    },
  );

  it.each(icons)(
    '$name bundles only its own file and the shared icon factory',
    async ({ name }) => {
      const { forgeFiles, baseUiParts } = await bundle(
        `export { ${name} } from './dist/icons/index.js';`,
      );

      expect(forgeFiles.filter((file) => file.startsWith('icons/'))).toEqual(
        [`icons/${iconFileName(name)}.js`, 'icons/create-icon.js'].sort(),
      );
      expect(baseUiParts).toEqual([]);
    },
  );

  it('drops every import that is not used', async () => {
    const names = (list: { name: string }[]) =>
      list.map(({ name }) => name).join(', ');
    const contents = await bundle(`
      import { ${names(components)} } from './dist/react/index.js';
      import { ${names(icons)} } from './dist/icons/index.js';
      import { cn } from './dist/utils/index.js';
      export const unused = 1;
    `);

    expect(contents).toEqual({ forgeFiles: [], baseUiParts: [] });
  });
});
