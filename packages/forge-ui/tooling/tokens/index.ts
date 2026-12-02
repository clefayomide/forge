// Token parsing shared by the token tests and the Storybook foundations pages.
// Browser-safe: callers pass CSS text in; nothing here touches the file system.

import type { ContrastPair, TokenMap, TokenSheet } from './types.ts';

const DECLARATION = /(--forge-[a-z0-9-]+)\s*:\s*([^;]+);/g;
const RULE = /([^{}]+)\{([^{}]*)\}/g;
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

/** Reads the `:root` and `.dark` blocks of tokens.css (innermost rules only). */
export function parseTokenSheet(css: string): TokenSheet {
  const root = new Map<string, string>();
  const dark = new Map<string, string>();

  for (const [, selector, body] of stripComments(css).matchAll(RULE)) {
    const target =
      selector?.trim() === ':root'
        ? root
        : selector?.trim() === '.dark'
          ? dark
          : undefined;

    if (target === undefined || body === undefined) continue;

    for (const [name, value] of declarations(body)) target.set(name, value);
  }

  return { root, dark };
}

/** Light-mode or dark-mode view: dark falls back to `:root` for anything it does not redefine. */
export function resolveMode(
  sheet: TokenSheet,
  mode: 'light' | 'dark',
): TokenMap {
  return mode === 'light'
    ? sheet.root
    : new Map([...sheet.root, ...sheet.dark]);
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
