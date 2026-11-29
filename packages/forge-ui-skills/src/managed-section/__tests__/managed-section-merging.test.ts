import {
  mergeSection,
  renderSection,
  SECTION_END,
  SECTION_START,
} from '../index.js';

const body = '# Forge UI\n\n- Prefer Forge components.';
const section = renderSection(body);

describe('managed section merging', () => {
  it('creates the file with only the section when none exists', () => {
    expect(mergeSection(undefined, body)).toEqual({
      kind: 'created',
      text: `${section}\n`,
    });
  });

  it('appends after existing content and keeps it byte for byte', () => {
    const own = '# My rules\n\n- Use tabs.\n';
    const result = mergeSection(own, body);

    expect(result).toEqual({
      kind: 'updated',
      text: `# My rules\n\n- Use tabs.\n\n${section}\n`,
    });
  });

  it('replaces only the managed section', () => {
    const file = `# Mine\n\n${SECTION_START}\nold\n${SECTION_END}\n\n## Also mine\n`;
    const result = mergeSection(file, body);

    expect(result).toEqual({
      kind: 'updated',
      text: `# Mine\n\n${section}\n\n## Also mine\n`,
    });
  });

  it('is idempotent', () => {
    const first = mergeSection('# Mine\n', body);

    if (first.kind === 'skipped') throw new Error('unexpected skip');

    expect(mergeSection(first.text, body)).toEqual({
      kind: 'unchanged',
      text: first.text,
    });
  });

  it('keeps CRLF line endings in a CRLF file', () => {
    const crlf = (text: string) => text.replace(/\n/g, '\r\n');
    const appended = mergeSection(crlf('# Mine\n'), body);

    expect(appended).toEqual({
      kind: 'updated',
      text: crlf(`# Mine\n\n${section}\n`),
    });

    if (appended.kind === 'skipped') throw new Error('unexpected skip');

    expect(mergeSection(appended.text, body)).toEqual({
      kind: 'unchanged',
      text: appended.text,
    });
  });

  it.each([
    ['a start without an end', `${SECTION_START}\nx\n`],
    ['an end without a start', `x\n${SECTION_END}\n`],
    ['reversed markers', `${SECTION_END}\n${SECTION_START}\n`],
    [
      'two sections',
      `${SECTION_START}\n${SECTION_END}\n${SECTION_START}\n${SECTION_END}\n`,
    ],
  ])('skips a file with %s', (_label, file) => {
    expect(mergeSection(file, body)).toMatchObject({ kind: 'skipped' });
  });
});
