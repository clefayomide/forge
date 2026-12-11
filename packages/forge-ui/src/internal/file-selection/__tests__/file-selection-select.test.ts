import { file } from '../../../../tooling/files/index.ts';

import { fileKeys, selectFiles } from '../select-files.ts';

const rules = {
  multiple: true,
  accept: undefined,
  maxFiles: undefined,
  maxSize: undefined,
};

describe('file selection select', () => {
  it('adds new files after the current ones with multiple', () => {
    const a = file('a.txt');
    const b = file('b.txt');

    expect(selectFiles([a], [b], rules)).toEqual({
      files: [a, b],
      rejections: [],
    });
  });

  it('skips files already chosen (same name, size and date) without rejecting them', () => {
    const a = file('a.txt');
    const copy = new File(['a.txt'], 'a.txt', { lastModified: a.lastModified });

    expect(selectFiles([a], [copy], rules)).toEqual({
      files: [a],
      rejections: [],
    });
  });

  it('rejects type before size, and size before count', () => {
    const wrong = file('a.exe', 'application/octet-stream', 50);
    const big = file('b.pdf', 'application/pdf', 50);
    const extra = file('c.pdf', 'application/pdf', 5);
    const kept = file('d.pdf', 'application/pdf', 5);

    expect(
      selectFiles([kept], [wrong, big, extra], {
        ...rules,
        accept: '.pdf',
        maxSize: 10,
        maxFiles: 1,
      }).rejections,
    ).toEqual([
      { file: wrong, reason: 'type' },
      { file: big, reason: 'size' },
      { file: extra, reason: 'count' },
    ]);
  });

  it('replaces the file without multiple, rejecting extra ones', () => {
    const a = file('a.txt');
    const b = file('b.txt');
    const c = file('c.txt');

    expect(selectFiles([a], [b, c], { ...rules, multiple: false })).toEqual({
      files: [b],
      rejections: [{ file: c, reason: 'count' }],
    });
  });

  it('keeps the current file without multiple when nothing new is accepted', () => {
    const a = file('a.txt');
    const big = file('big.txt', 'text/plain', 20);

    expect(
      selectFiles([a], [big], { ...rules, multiple: false, maxSize: 10 }).files,
    ).toEqual([a]);
  });

  it('keys files by name, counting repeats', () => {
    expect(
      fileKeys([file('a.txt'), file('b.txt'), new File(['x'], 'a.txt')]),
    ).toEqual(['a.txt:0', 'b.txt:0', 'a.txt:1']);
  });
});
