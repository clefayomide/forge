// Media-query checks for component stylesheets: what a stylesheet does
// under a user preference such as `forced-colors: active` or
// `prefers-contrast: more`. Browser-safe: callers pass CSS text in.
import { rawColorsInValue } from '../raw-colors/index.ts';
import { stripComments } from '../tokens/index.ts';

import type { MediaRule } from './types.ts';

// A flat rule (no nested blocks) inside a media block.
const FLAT_RULE = /([^{}]+)\{([^{}]*)\}/g;

/**
 * The colours forced-colours mode draws with. Anything else is replaced by
 * the browser, so a rule that sets a colour there must use one of these.
 */
export const SYSTEM_COLORS = [
  'AccentColor',
  'AccentColorText',
  'ActiveText',
  'ButtonBorder',
  'ButtonFace',
  'ButtonText',
  'Canvas',
  'CanvasText',
  'Field',
  'FieldText',
  'GrayText',
  'Highlight',
  'HighlightText',
  'LinkText',
  'Mark',
  'MarkText',
  'SelectedItem',
  'SelectedItemText',
  'VisitedText',
] as const;

const COLOR_DECLARATION =
  /(?:^|;)\s*((?:background-)?color|(?:border|outline)(?:-[a-z]+)*-color|fill|stroke)\s*:\s*([^;]+)/g;
// Shorthands that can carry a colour among other values.
const SHORTHAND_DECLARATION =
  /(?:^|;)\s*(background|outline|border(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?)\s*:\s*([^;]+)/g;
const SYSTEM_COLOR_WORD = new RegExp(
  `\\b(?:${SYSTEM_COLORS.join('|')})\\b`,
  'i',
);
const SYSTEM_COLOR = new RegExp(
  `^(?:${SYSTEM_COLORS.join('|')}|currentColor|transparent|inherit)$`,
  'i',
);

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function mediaPattern(query: string): RegExp {
  const [feature = '', value = ''] = query.split(':').map((s) => s.trim());

  return new RegExp(
    `@media\\s*\\(\\s*${escape(feature)}\\s*:\\s*${escape(value)}\\s*\\)\\s*\\{`,
    'g',
  );
}

/** The index just past the brace that closes the block opening before `start`. */
function blockEnd(css: string, start: number): number {
  let depth = 1;
  let end = start;

  while (end < css.length && depth > 0) {
    if (css[end] === '{') depth += 1;
    if (css[end] === '}') depth -= 1;
    end += 1;
  }

  return end;
}

const collapse = (text: string) => text.replace(/\s+/g, ' ').trim();

/** The flat rules inside every `@media (<query>)` block, such as `forced-colors: active`. */
export function mediaRules(css: string, query: string): MediaRule[] {
  const text = stripComments(css);

  return [...text.matchAll(mediaPattern(query))].flatMap((match) => {
    const start = match.index + match[0].length;
    const body = text.slice(start, blockEnd(text, start) - 1);

    return [...body.matchAll(FLAT_RULE)].map(([, selector, declarations]) => ({
      selector: collapse(selector ?? ''),
      declarations: collapse(declarations ?? ''),
    }));
  });
}

/** The stylesheet without its `@media (<query>)` blocks. */
export function withoutMedia(css: string, query: string): string {
  let text = stripComments(css);
  const pattern = mediaPattern(query);

  for (let match = pattern.exec(text); match; match = pattern.exec(text)) {
    const start = match.index + match[0].length;
    text = text.slice(0, match.index) + text.slice(blockEnd(text, start));
    pattern.lastIndex = match.index;
  }

  return text;
}

/**
 * Colours a forced-colours rule sets that the browser would replace: any
 * value that isn't a system colour, and, unless the rule opts out with
 * `forced-color-adjust: none`, system colours too (browsers force those
 * as well).
 */
export function forcedColorProblems(rule: MediaRule): string[] {
  const optedOut = /(?:^|;)\s*forced-color-adjust\s*:\s*none\b/.test(
    rule.declarations,
  );

  const longhands = [...rule.declarations.matchAll(COLOR_DECLARATION)].flatMap(
    ([, property = '', value = '']) => {
      const v = value.trim();

      if (!SYSTEM_COLOR.test(v))
        return [`${property}: ${v} (not a system colour)`];

      return optedOut || /^(?:inherit|transparent|currentColor)$/i.test(v)
        ? []
        : [`${property}: ${v} (forced unless forced-color-adjust: none)`];
    },
  );
  const shorthands = [
    ...rule.declarations.matchAll(SHORTHAND_DECLARATION),
  ].flatMap(([, property = '', value = '']) => {
    const v = value.trim();

    if (/var\(/.test(v) || rawColorsInValue(v).length > 0)
      return [`${property}: ${v} (not a system colour)`];

    return SYSTEM_COLOR_WORD.test(v) && !optedOut
      ? [`${property}: ${v} (forced unless forced-color-adjust: none)`]
      : [];
  });

  return [...longhands, ...shorthands];
}
