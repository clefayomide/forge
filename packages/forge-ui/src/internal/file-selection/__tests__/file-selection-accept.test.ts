import { file } from '../../../../tooling/files/index.ts';

import { matchesAccept } from '../select-files.ts';

describe('file selection accept', () => {
  it('accepts everything without an accept list', () => {
    expect(
      matchesAccept(file('a.exe', 'application/x-msdownload'), undefined),
    ).toBe(true);
    expect(matchesAccept(file('a.exe'), ' ')).toBe(true);
  });

  it('matches extensions, ignoring case', () => {
    expect(matchesAccept(file('Report.PDF', ''), '.pdf')).toBe(true);
    expect(matchesAccept(file('report.doc', ''), '.pdf')).toBe(false);
  });

  it('matches a type family such as image/*', () => {
    expect(matchesAccept(file('a.png', 'image/png'), 'image/*')).toBe(true);
    expect(matchesAccept(file('a.mp4', 'video/mp4'), 'image/*')).toBe(false);
  });

  it('matches exact MIME types, and any token of a list', () => {
    expect(matchesAccept(file('a.csv', 'text/csv'), 'text/csv')).toBe(true);
    expect(matchesAccept(file('a.csv', 'text/csv'), '.pdf, text/csv')).toBe(
      true,
    );
    expect(matchesAccept(file('a.txt', 'text/plain'), '.pdf,text/csv')).toBe(
      false,
    );
  });
});
