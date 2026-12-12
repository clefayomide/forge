// Interaction checks for stylesheets: hover feedback only where the device
// can hover, and pressable elements that respond on press. Browser-safe:
// callers pass CSS text in.
import { stripComments } from '../tokens/index.ts';

const HOVER_MEDIA = /@media\s*\(\s*hover:\s*hover\s*\)\s*\{/;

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

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The bodies of every rule whose whole selector is `selector`. */
function ruleBodies(css: string, selector: string): string[] {
  const opening = new RegExp(`(?:^|[{};])\\s*${escape(selector)}\\s*\\{`, 'g');

  return [...css.matchAll(opening)].map((match) => {
    const start = match.index + match[0].length;

    return css.slice(start, blockEnd(css, start) - 1);
  });
}

/**
 * Selectors that use `:hover` outside an `@media (hover: hover)` block. On a
 * touch screen such a rule sticks after a tap, until the next tap elsewhere.
 */
export function ungatedHoverSelectors(css: string): string[] {
  let text = stripComments(css);

  for (
    let match = HOVER_MEDIA.exec(text);
    match;
    match = HOVER_MEDIA.exec(text)
  ) {
    const start = match.index + match[0].length;
    text = text.slice(0, match.index) + text.slice(blockEnd(text, start));
  }

  return [...text.matchAll(/([^{};]*:hover[^{};]*)\{/g)].map((m) =>
    (m[1] ?? '').trim().replace(/\s+/g, ' '),
  );
}

/** The declarations of the rules whose whole selector is `selector`, without their nested rules. */
export function ruleDeclarations(css: string, selector: string): string {
  return ruleBodies(stripComments(css), selector)
    .map((body) => {
      let flat = body;
      let previous = '';

      while (flat !== previous) {
        previous = flat;
        flat = flat.replace(/[^{};]*\{[^{}]*\}/g, '');
      }

      return flat.replace(/\s+/g, ' ').trim();
    })
    .join(' ');
}

/** Whether `selector` has an `:active` rule: `selector:active…` or a nested `&:active`. */
export function respondsToPress(css: string, selector: string): boolean {
  const text = stripComments(css);

  return (
    new RegExp(`${escape(selector)}:active`).test(text) ||
    ruleBodies(text, selector).some((body) => /&:active/.test(body))
  );
}
