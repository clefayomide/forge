// Motion checks for component stylesheets: the animation contract and the
// "motion tokens only" rule. Browser-safe: callers pass CSS text in.
import { stripComments } from '../tokens/index.ts';

import type { AnimationRules } from './types.ts';

const REDUCED_MOTION =
  /@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)\s*\{/g;
const ANIMATION_VALUE = /\[data-animation=['"]([a-z0-9-]+)['"]\]/g;
// A flat rule (no nested blocks) inside the reduced-motion block.
const FLAT_RULE = /([^{}]+)\{([^{}]*)\}/g;
// Declarations that actually stop the movement: removing it, or swapping it
// for the shared opacity-only fade (a gentler equivalent, not nothing).
const STOPS_MOTION =
  /(?:^|;)\s*(?:(?:transform|animation|transition)\s*:\s*none|display\s*:\s*none|animation\s*:\s*forge-fade-in(?![\w-])[^;]*)\s*(?:;|$)/;
const MOTION_DECLARATION =
  /(?:^|[;{\s])((?:transition|animation)[a-z-]*)\s*:\s*([^;{}]+)/gi;
const RAW_TIME = /(?<![\w-])\d*\.?\d+m?s\b/g;
const RAW_EASING =
  /\b(?:cubic-bezier|steps)\(|(?<![\w-])(?:ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)(?![\w-])/g;

/** The text inside the block that opens just before `start`. */
function blockBody(css: string, start: number): string {
  let depth = 1;
  let end = start;

  while (end < css.length && depth > 0) {
    if (css[end] === '{') depth += 1;
    if (css[end] === '}') depth -= 1;
    end += 1;
  }

  return css.slice(start, end - 1);
}

const values = (css: string) =>
  [
    ...new Set([...css.matchAll(ANIMATION_VALUE)].map((m) => m[1] ?? '')),
  ].sort();

/** `data-animation` values whose reduced-motion rule really stops the movement. */
const stoppedValues = (body: string) =>
  values(
    [...body.matchAll(FLAT_RULE)]
      .filter(([, , declarations]) => STOPS_MOTION.test(declarations ?? ''))
      .map(([, selector]) => selector ?? '')
      .join('\n'),
  );

/**
 * Which `data-animation` values a stylesheet animates, and which it stops under
 * reduced motion: a value counts only when one of its reduced-motion rules sets
 * `transform`, `animation` or `transition` to `none`, or `display: none`, or
 * swaps the animation for `forge-fade-in` (opacity only).
 */
export function animationRules(css: string): AnimationRules {
  const text = stripComments(css);
  const reducedBlocks = [...text.matchAll(REDUCED_MOTION)].map((m) => {
    const body = blockBody(text, m.index + m[0].length);

    return { from: m.index, to: m.index + m[0].length + body.length + 1, body };
  });

  let outside = text;
  for (const block of [...reducedBlocks].reverse()) {
    outside = outside.slice(0, block.from) + outside.slice(block.to);
  }

  return {
    motion: values(outside),
    reducedMotion: stoppedValues(reducedBlocks.map((b) => b.body).join('\n')),
  };
}

/** Durations and easings written as raw values instead of `--forge-duration-*` / `--forge-ease-*` tokens. */
export function rawMotionValues(css: string): string[] {
  const found: string[] = [];

  for (const [, , value] of stripComments(css).matchAll(MOTION_DECLARATION)) {
    if (value === undefined) continue;

    const withoutVars = value.replace(/var\([^)]*\)/g, '');

    found.push(
      ...[...withoutVars.matchAll(RAW_TIME)].map((m) => m[0]),
      ...[...withoutVars.matchAll(RAW_EASING)].map((m) => m[0]),
    );
  }

  return found;
}
