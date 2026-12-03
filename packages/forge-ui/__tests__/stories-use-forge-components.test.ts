// @vitest-environment node
// Stories show Forge the way apps should use it: layout comes from Flex and
// Grid, copy from Text and Heading, and spacing from their props. Native
// elements appear only as a `render` target (`render={<ul />}`) or as list
// items inside one.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const srcDir = join(import.meta.dirname, '../src');

const stories = readdirSync(srcDir, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.stories.tsx'))
  .map((file) => file.split('\\').join('/'))
  .sort();

// An opening layout or text tag that isn't the value of a `render` prop or
// quoted as code in a story's description (\`<div>\`).
const NATIVE_ELEMENT =
  /(?<!render=\{|render: |`)<(div|span|p|h[1-6]|code|main|section|article|aside|nav|header|footer|ul|ol)\b/g;

const offences = (file: string) => {
  const source = readFileSync(join(srcDir, file), 'utf8');

  return [
    ...[...source.matchAll(NATIVE_ELEMENT)].map((match) => `<${match[1]}>`),
    ...[...source.matchAll(/\bstyle=\{/g)].map(() => 'style'),
  ];
};

describe('stories use Forge components', () => {
  it('finds the stories', () => {
    expect(stories).toEqual(
      expect.arrayContaining([
        'icons/icons.stories.tsx',
        'react/button/button.stories.tsx',
        'react/grid/grid.stories.tsx',
      ]),
    );
  });

  it.each(stories)(
    '%s has no inline styles or bare layout and text elements',
    (file) => {
      expect(offences(file)).toEqual([]);
    },
  );
});
