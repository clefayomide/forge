import { file } from '../../../../tooling/files/index.ts';

import { describeRejections } from '../constants.ts';

describe('file selection messages', () => {
  it('explains one rejected file by its reason', () => {
    expect(describeRejections([{ file: file('a.exe'), reason: 'type' }])).toBe(
      "a.exe wasn't added: this file type isn't accepted.",
    );
    expect(describeRejections([{ file: file('a.mov'), reason: 'size' }])).toBe(
      "a.mov wasn't added: it's too large.",
    );
  });

  it('counts several rejected files, and says nothing for none', () => {
    expect(
      describeRejections([
        { file: file('a'), reason: 'type' },
        { file: file('b'), reason: 'size' },
      ]),
    ).toBe("2 files weren't added.");
    expect(describeRejections([])).toBe('');
  });
});
