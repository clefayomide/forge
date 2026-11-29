// Merges Forge's rules into a rules file (AGENTS.md) without touching
// anything outside the marked section.
import type { SectionResult } from './types.js';

export const SECTION_START = '<!-- forge-ui-skills:start -->';
export const SECTION_END = '<!-- forge-ui-skills:end -->';
const NOTICE =
  '<!-- Managed by @victorolorunfemi/forge-ui-skills. Edits inside this section are replaced on the next install. -->';

/** The full managed section, markers included, for the given rules body. */
export function renderSection(body: string): string {
  return `${SECTION_START}\n${NOTICE}\n\n${body.trim()}\n\n${SECTION_END}`;
}

function count(text: string, needle: string): number {
  return text.split(needle).length - 1;
}

/**
 * Adds or refreshes the managed section.
 * - No file: create it with only the section.
 * - No markers: append the section after the existing content.
 * - One well-formed section: replace just that section.
 * - Anything else (a missing, repeated or reversed marker): skip, because
 *   guessing could delete the user's own text.
 */
export function mergeSection(
  existing: string | undefined,
  body: string,
): SectionResult {
  if (existing === undefined) {
    return { kind: 'created', text: `${renderSection(body)}\n` };
  }

  // Keep the file's own line endings, so a CRLF file doesn't end up mixed.
  const eol = existing.includes('\r\n') ? '\r\n' : '\n';
  const section = renderSection(body.replace(/\r?\n/g, '\n')).replace(
    /\n/g,
    eol,
  );

  const starts = count(existing, SECTION_START);
  const ends = count(existing, SECTION_END);

  if (starts === 0 && ends === 0) {
    const before = existing.trimEnd();
    const text = before
      ? `${before}${eol}${eol}${section}${eol}`
      : `${section}${eol}`;

    return { kind: 'updated', text };
  }

  const start = existing.indexOf(SECTION_START);
  const end = existing.indexOf(SECTION_END);

  if (starts !== 1 || ends !== 1 || end < start) {
    return {
      kind: 'skipped',
      reason: `the ${SECTION_START} … ${SECTION_END} markers are malformed; fix them by hand`,
    };
  }

  const text =
    existing.slice(0, start) +
    section +
    existing.slice(end + SECTION_END.length);

  return text === existing
    ? { kind: 'unchanged', text }
    : { kind: 'updated', text };
}
