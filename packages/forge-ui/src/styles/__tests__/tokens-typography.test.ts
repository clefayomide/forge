// @vitest-environment node
// The type scale: letter spacing and line height change with size. Small
// text stays open for legibility, larger text and headings get tighter, and
// any rule that changes the font size also sets the letter spacing.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { stripComments } from '../../../tooling/tokens/index.ts';

import { sheet } from './tokens.mock.ts';

// A token's number, following one `var(--…)` alias.
const value = (name: string): number => {
  const raw = sheet.root.get(name) ?? '';
  const alias = /^var\((--[\w-]+)\)$/.exec(raw)?.[1];

  return alias ? value(alias) : Number.parseFloat(raw);
};

const HEADING_SIZES = ['sm', 'md', 'lg', 'xl', '2xl'];

const srcDir = fileURLToPath(new URL('../../', import.meta.url));
// Every flat rule (no nested blocks) in the component stylesheets.
const rules = readdirSync(srcDir, { recursive: true, encoding: 'utf8' })
  .filter((path) => path.endsWith('.css') && !path.endsWith('tokens.css'))
  .flatMap((path) =>
    [
      ...stripComments(readFileSync(join(srcDir, path), 'utf8')).matchAll(
        /([^{}]+)\{([^{}]*)\}/g,
      ),
    ].map(([, selector, body]) => ({
      where: `${path.split('\\').join('/')}: ${(selector ?? '').trim()}`,
      body: body ?? '',
    })),
  );

describe('tokens.css type scale', () => {
  it('keeps small text open and tightens larger body text', () => {
    expect(value('--forge-tracking-xs')).toBeGreaterThanOrEqual(0);
    expect(value('--forge-tracking-sm')).toBeGreaterThanOrEqual(0);
    expect(value('--forge-tracking-normal')).toBeLessThan(
      value('--forge-tracking-sm'),
    );
    expect(value('--forge-tracking-lg')).toBeLessThan(
      value('--forge-tracking-normal'),
    );
  });

  it('tightens heading letter spacing and line height as the size grows', () => {
    const tracking = HEADING_SIZES.map((size) =>
      value(`--forge-tracking-heading-${size}`),
    );
    const leading = HEADING_SIZES.map((size) =>
      value(`--forge-leading-heading-${size}`),
    );

    expect(tracking).toEqual([...tracking].sort((a, b) => b - a));
    expect(new Set(tracking).size).toBe(tracking.length);
    expect(leading).toEqual([...leading].sort((a, b) => b - a));
    expect(new Set(leading).size).toBe(leading.length);
  });

  it('keeps the lg heading on the original heading tokens, so overriding them still works', () => {
    expect(sheet.root.get('--forge-tracking-heading-lg')).toBe(
      'var(--forge-tracking-heading)',
    );
    expect(sheet.root.get('--forge-leading-heading-lg')).toBe(
      'var(--forge-leading-heading)',
    );
  });

  it('finds the rules that set a font size', () => {
    expect(
      rules.filter(({ body }) => /font-size:/.test(body)).length,
    ).toBeGreaterThan(10);
  });

  it('sets the letter spacing wherever a rule sets the font size', () => {
    const offenders = rules
      .filter(({ body }) =>
        /(^|;)\s*font-size:\s*var\(--forge-text-/.test(body),
      )
      .filter(
        ({ body }) => !/letter-spacing:\s*var\(--forge-tracking-/.test(body),
      )
      .map(({ where }) => where);

    expect(offenders, offenders.join('\n')).toEqual([]);
  });
});
