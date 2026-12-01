// Finds and rewrites the generated API sections of a SKILL.md. Prose
// outside the markers is hand-written and never touched.
import type { ApiBlock } from './types.ts';

const START = /<!-- forge:api:start ([^>]*?) -->/g;
const END = '<!-- forge:api:end -->';
const NOTICE =
  '<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->';
// Prettier would pad the generated tables, so the generated text opts out of formatting.
const FORMAT_OFF = '<!-- prettier-ignore-start -->';
const FORMAT_ON = '<!-- prettier-ignore-end -->';

/** Returns every API block, or throws if a marker is malformed. */
export function findBlocks(text: string): ApiBlock[] {
  const blocks: ApiBlock[] = [];
  let searchFrom = 0;

  for (const match of text.matchAll(START)) {
    if (match.index < searchFrom) {
      throw new Error('an API start marker appears inside another API block');
    }

    const names = (match[1] ?? '').split(/[\s,]+/).filter(Boolean);

    if (names.length === 0) {
      throw new Error('an API start marker names no exports');
    }

    const endIndex = text.indexOf(END, match.index);
    if (endIndex === -1) throw new Error('an API start marker has no end');

    const end = endIndex + END.length;
    blocks.push({ names, start: match.index, end });
    searchFrom = end;
  }

  const ends = text.split(END).length - 1;

  if (ends !== blocks.length) {
    throw new Error('an API end marker has no matching start');
  }

  return blocks;
}

/** Replaces each block's contents with `render(names)`. */
export function replaceBlocks(
  text: string,
  render: (names: readonly string[]) => string,
): string {
  let out = '';
  let last = 0;

  for (const block of findBlocks(text)) {
    out += text.slice(last, block.start);
    out += [
      `<!-- forge:api:start ${block.names.join(' ')} -->`,
      NOTICE,
      FORMAT_OFF,
      '',
      render(block.names).trim(),
      '',
      FORMAT_ON,
      END,
    ].join('\n');
    last = block.end;
  }

  return out + text.slice(last);
}
