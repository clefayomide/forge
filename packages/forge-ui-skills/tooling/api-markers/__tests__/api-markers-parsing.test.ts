import { findBlocks } from '../index.ts';
import { skill } from './api-markers.mock.ts';

describe('API marker parsing', () => {
  it('reads the export names from the start marker', () => {
    expect(findBlocks(skill).map((b) => b.names)).toEqual([
      ['Dialog.Root', 'Dialog.Popup'],
    ]);
  });

  it('accepts comma-separated names', () => {
    const text =
      '<!-- forge:api:start ThemeProvider, useTheme -->\n<!-- forge:api:end -->';

    expect(findBlocks(text)[0]?.names).toEqual(['ThemeProvider', 'useTheme']);
  });

  it.each([
    ['a start without an end', '<!-- forge:api:start Button -->\n'],
    ['an end without a start', 'x\n<!-- forge:api:end -->\n'],
    [
      'a start that names nothing',
      '<!-- forge:api:start  -->\n<!-- forge:api:end -->',
    ],
    [
      'nested starts',
      '<!-- forge:api:start A -->\n<!-- forge:api:start B -->\n<!-- forge:api:end -->',
    ],
  ])('rejects %s', (_label, text) => {
    expect(() => findBlocks(text)).toThrow();
  });
});
