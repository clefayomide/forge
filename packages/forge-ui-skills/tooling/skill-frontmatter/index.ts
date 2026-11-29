// Validates SKILL.md files against the Agent Skills format (agentskills.io)
// plus Forge's own limits.
import type { Frontmatter } from './types.ts';

/** Optional fields allowed by the Agent Skills spec. */
const KNOWN_FIELDS = new Set([
  'name',
  'description',
  'license',
  'compatibility',
  'metadata',
  'allowed-tools',
]);
const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Forge's limit, stricter than the spec's 500 lines, so skills stay cheap to load. */
export const MAX_LINES = 150;

/** Parses the top-level `key: value` lines of the frontmatter block. */
export function parseFrontmatter(text: string): Frontmatter | undefined {
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (match === null) return undefined;

  const fields = new Map<string, string>();

  for (const line of (match[1] ?? '').split('\n')) {
    const field = /^([a-z][a-z-]*):\s*(.*)$/.exec(line);
    if (field?.[1] !== undefined) fields.set(field[1], (field[2] ?? '').trim());
  }

  return { fields, body: text.slice(match[0].length) };
}

/** Returns every problem with a skill file; an empty list means it is valid. */
export function validateSkill(folder: string, text: string): string[] {
  const frontmatter = parseFrontmatter(text);
  if (frontmatter === undefined) return ['missing YAML frontmatter'];

  const problems: string[] = [];
  const name = frontmatter.fields.get('name') ?? '';
  const description = frontmatter.fields.get('description') ?? '';

  if (!NAME.test(name) || name.length > 64) {
    problems.push(
      `name "${name}" must be 1-64 lowercase letters, digits and single hyphens`,
    );
  }

  if (name !== folder) {
    problems.push(`name "${name}" must match its folder "${folder}"`);
  }

  if (description === '' || description.length > 1024) {
    problems.push('description must be 1-1024 characters');
  }

  if (!description.startsWith('Use when')) {
    problems.push('description must be a trigger starting with "Use when"');
  }

  for (const key of frontmatter.fields.keys()) {
    if (!KNOWN_FIELDS.has(key))
      problems.push(`unknown frontmatter field "${key}"`);
  }

  const lines = text.trimEnd().split('\n').length;

  if (lines > MAX_LINES) {
    problems.push(`${lines} lines; keep skills under ${MAX_LINES}`);
  }

  return problems;
}
