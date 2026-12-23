// Token parsing shared by the token tests and the Storybook foundations pages.
// Browser-safe: callers pass CSS text in; nothing here touches the file system.

import type {
  Contrast,
  ContrastPair,
  ModeTokens,
  TokenMap,
  TokenSheet,
} from './types.ts';

const DECLARATION = /(--forge-[a-z0-9-]+)\s*:\s*([^;]+);/g;
const USAGE = /var\(\s*(--forge-[a-z0-9-]+)/g;

export function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function declarations(body: string): Map<string, string> {
  const out = new Map<string, string>();

  for (const [, name, value] of body.matchAll(DECLARATION)) {
    if (name !== undefined && value !== undefined) {
      out.set(name, value.replace(/\s+/g, ' ').trim());
    }
  }

  return out;
}

interface InnermostRule {
  readonly selector: string;
  readonly body: string;
  /** The at-rule preludes around the rule, outermost first (`@layer forge`, `@media …`). */
  readonly atRules: readonly string[];
}

/** Rules without nested rules, with the at-rules they sit in. */
function innermostRules(css: string): InnermostRule[] {
  const rules: InnermostRule[] = [];
  const open: { prelude: string; start: number; nested: boolean }[] = [];
  let preludeStart = 0;

  for (let i = 0; i < css.length; i += 1) {
    const char = css[i];

    if (char === '{') {
      const parent = open.at(-1);

      if (parent !== undefined) parent.nested = true;

      open.push({
        prelude: css.slice(preludeStart, i).trim(),
        start: i + 1,
        nested: false,
      });
      preludeStart = i + 1;
    } else if (char === '}') {
      const rule = open.pop();

      if (rule !== undefined && !rule.nested) {
        rules.push({
          selector: rule.prelude,
          body: css.slice(rule.start, i),
          atRules: open.map((o) => o.prelude).filter((p) => p.startsWith('@')),
        });
      }

      preludeStart = i + 1;
    } else if (char === ';') {
      preludeStart = i + 1;
    }
  }

  return rules;
}

const CONTRAST_MORE = /^@media\s*\(\s*prefers-contrast\s*:\s*more\s*\)$/;

/**
 * Reads the `:root` and `.dark` blocks of tokens.css (innermost rules only):
 * the base set outside any `@media`, and the overrides inside
 * `@media (prefers-contrast: more)`. Other media blocks are ignored.
 */
export function parseTokenSheet(css: string): TokenSheet {
  const base = {
    root: new Map<string, string>(),
    dark: new Map<string, string>(),
  };
  const more = {
    root: new Map<string, string>(),
    dark: new Map<string, string>(),
  };

  for (const { selector, body, atRules } of innermostRules(
    stripComments(css),
  )) {
    const media = atRules.filter((a) => a.startsWith('@media'));
    const set =
      media.length === 0
        ? base
        : media.length === 1 && CONTRAST_MORE.test(media[0] ?? '')
          ? more
          : undefined;
    const target =
      selector === ':root'
        ? set?.root
        : selector === '.dark'
          ? set?.dark
          : undefined;

    if (target === undefined) continue;

    for (const [name, value] of declarations(body)) target.set(name, value);
  }

  return { ...base, contrastMore: more };
}

const ALIAS = /^var\(\s*(--forge-[a-z0-9-]+)\s*\)$/;

/** Replaces values that are only `var(--forge-…)` with what that token resolves to. */
function resolveAliases(tokens: Map<string, string>): TokenMap {
  for (const [name, value] of tokens) {
    let resolved = value;
    const seen = new Set([name]);

    for (
      let alias = ALIAS.exec(resolved)?.[1];
      alias !== undefined && !seen.has(alias) && tokens.has(alias);
      alias = ALIAS.exec(resolved)?.[1]
    ) {
      seen.add(alias);
      resolved = tokens.get(alias) ?? resolved;
    }

    tokens.set(name, resolved);
  }

  return tokens;
}

/**
 * The tokens in effect for a mode, in cascade order: `:root`, then `.dark`
 * in dark mode; with `contrast: 'more'`, the `prefers-contrast: more`
 * overrides on top (`:root`, then `.dark`). Values that only alias another
 * token resolve to that token's value in the same mode.
 */
export function resolveMode(
  sheet: TokenSheet,
  mode: 'light' | 'dark',
  contrast: Contrast = 'no-preference',
): TokenMap {
  const layers: ModeTokens[] =
    contrast === 'more' ? [sheet, sheet.contrastMore] : [sheet];

  return resolveAliases(
    new Map(
      layers.flatMap((layer) =>
        mode === 'light' ? [...layer.root] : [...layer.root, ...layer.dark],
      ),
    ),
  );
}

/** Every `--forge-x` / `--forge-x-foreground` pair, required to reach 4.5:1. */
export function discoverPairs(tokens: TokenMap): ContrastPair[] {
  const pairs: ContrastPair[] = [];

  for (const name of tokens.keys()) {
    if (!name.endsWith('-foreground')) continue;

    const background = name.slice(0, -'-foreground'.length);

    if (tokens.has(background)) {
      pairs.push({ foreground: name, background, min: 4.5 });
    }
  }

  return pairs;
}

/** Custom properties a stylesheet defines, wherever they are declared. */
export function definedProperties(css: string): Set<string> {
  return new Set(declarations(stripComments(css)).keys());
}

/** Custom properties referenced through `var(--forge-…)`. */
export function usedProperties(source: string): Set<string> {
  const out = new Set<string>();

  for (const [, name] of stripComments(source).matchAll(USAGE)) {
    if (name !== undefined) out.add(name);
  }

  return out;
}
