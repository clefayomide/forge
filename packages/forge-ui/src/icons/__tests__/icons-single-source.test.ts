// @vitest-environment node
// Icons live only in src/icons: components, styles, stories, docs and tests
// import them instead of drawing their own SVG.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const packageDir = join(import.meta.dirname, '../../../');

// JSX or HTML <svg>, createElement('svg'), and SVG data URIs in CSS or strings.
const INLINE_SVG = /<svg\b|createElement\(\s*['"]svg['"]|data:image\/svg/;

const inlineSvgFiles = ['src', 'docs']
  .flatMap((dir) =>
    readdirSync(join(packageDir, dir), { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(ts|tsx|mdx|css)$/.test(file))
      .map((file) => join(dir, file).split('\\').join('/')),
  )
  .filter((path) => !path.startsWith('src/icons/'))
  .filter((path) =>
    INLINE_SVG.test(readFileSync(join(packageDir, path), 'utf8')),
  );

describe('icon single source', () => {
  it('has no inline SVG outside src/icons', () => {
    expect(inlineSvgFiles).toEqual([]);
  });
});
