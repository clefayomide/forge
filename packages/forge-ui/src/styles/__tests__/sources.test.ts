// @vitest-environment node
// Source-wide token rules: no raw colours outside tokens.css, and every
// var(--forge-…) a component uses must be defined somewhere.
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';
import {
  rawColorsInCss,
  rawColorsInScript,
} from '../../../tooling/raw-colors/index.js';
import {
  definedProperties,
  usedProperties,
} from '../../../tooling/tokens/index.js';

const srcDir = fileURLToPath(new URL('../../', import.meta.url));

const files = readdirSync(srcDir, { recursive: true, encoding: 'utf8' })
  .filter((f) => /\.(css|tsx?)$/.test(f))
  .filter((f) => !/(^|[\\/])__tests__[\\/]/.test(f) && !/\.stories\./.test(f))
  .map((f) => ({
    path: relative(srcDir, join(srcDir, f)).split('\\').join('/'),
    text: readFileSync(join(srcDir, f), 'utf8'),
  }));

const cssFiles = files.filter((f) => f.path.endsWith('.css'));
const isTokenFile = (path: string) => path === 'styles/tokens.css';

describe('source scan', () => {
  it('covers the stylesheets and modules under src', () => {
    expect(cssFiles.map((f) => f.path)).toEqual(
      expect.arrayContaining(['styles/tokens.css', 'styles/base.css']),
    );
    expect(files.some((f) => f.path === 'utils/cn/index.ts')).toBe(true);
  });

  it('has no raw colours outside tokens.css', () => {
    const offenders = files
      .filter((f) => !isTokenFile(f.path))
      .flatMap((f) =>
        (f.path.endsWith('.css')
          ? rawColorsInCss(f.text)
          : rawColorsInScript(f.text)
        ).map((c) => `${f.path}: ${c}`),
      );
    expect(offenders, offenders.join('\n')).toEqual([]);
  });

  it('references only custom properties that are defined', () => {
    const defined = new Set(
      cssFiles.flatMap((f) => [...definedProperties(f.text)]),
    );
    const undefinedRefs = files.flatMap((f) =>
      [...usedProperties(f.text)]
        .filter((name) => !defined.has(name))
        .map((name) => `${f.path}: ${name}`),
    );
    expect(undefinedRefs, undefinedRefs.join('\n')).toEqual([]);
  });
});

describe('detectors', () => {
  it('flags raw colours in CSS declarations', () => {
    expect(
      rawColorsInCss(
        '.a { color: #fff; background: rgb(0 0 0); border-color: red; --x: oklch(1 0 0); }',
      ),
    ).toEqual(['#fff', 'rgb(', 'red', 'oklch(']);
  });

  it('allows tokens and colour keywords', () => {
    expect(
      rawColorsInCss(
        '/* #fff red */ .a:hover { color: var(--forge-foreground); fill: currentColor; background: transparent; }',
      ),
    ).toEqual([]);
  });

  it('flags raw colours inside script string literals only', () => {
    expect(
      rawColorsInScript(
        "const s = { color: '#ff0000' }; class A { #add = 1 }; const c = `hsl(0 0% 0%)`;",
      ),
    ).toEqual(['#ff0000', 'hsl(']);
  });

  it('reports a misspelt token as undefined', () => {
    const defined = definedProperties(':root { --forge-primary: red; }');
    const used = usedProperties('.a { color: var(--forge-primry); }');
    expect([...used].filter((n) => !defined.has(n))).toEqual([
      '--forge-primry',
    ]);
  });
});
