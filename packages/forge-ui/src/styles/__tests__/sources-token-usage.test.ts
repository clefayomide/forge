// @vitest-environment node
// Source-wide token rules: no raw colours outside tokens.css, durations and
// easings only through motion tokens, and every var(--forge-…) a component
// uses must be defined somewhere.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

import { rawMotionValues } from '../../../tooling/motion/index.ts';
import {
  rawColorsInCss,
  rawColorsInScript,
} from '../../../tooling/raw-colors/index.ts';
import {
  definedProperties,
  usedProperties,
} from '../../../tooling/tokens/index.ts';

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

describe('source token usage', () => {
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

  it('uses motion tokens for every duration and easing outside tokens.css', () => {
    const offenders = cssFiles
      .filter((f) => !isTokenFile(f.path))
      .flatMap((f) => rawMotionValues(f.text).map((v) => `${f.path}: ${v}`));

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
