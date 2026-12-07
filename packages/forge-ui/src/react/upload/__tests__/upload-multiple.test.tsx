import { vi } from 'vitest';

import { chooseFiles, file, renderUpload } from './upload.mock.tsx';

describe('upload multiple', () => {
  it('adds each pick to the files already chosen, in the input too', () => {
    const onFilesChange = vi.fn();
    const { input, chipNames } = renderUpload({
      multiple: true,
      maxChips: 5,
      onFilesChange,
    });

    chooseFiles(input(), [file('a.txt'), file('b.txt')]);
    chooseFiles(input(), file('c.txt'));

    expect(chipNames()).toEqual(['a.txt', 'b.txt', 'c.txt']);
    expect([...(input().files ?? [])].map((f) => f.name)).toEqual([
      'a.txt',
      'b.txt',
      'c.txt',
    ]);
    expect(onFilesChange).toHaveBeenCalledTimes(2);
  });

  it('skips a file that is already chosen', () => {
    const { input, chipNames } = renderUpload({ multiple: true });
    const a = file('a.txt');

    chooseFiles(input(), a);
    chooseFiles(input(), a);

    expect(chipNames()).toEqual(['a.txt']);
  });

  it('stops at maxFiles and reports the rest', () => {
    const onReject = vi.fn();
    const { input, chipNames, root } = renderUpload({
      multiple: true,
      maxFiles: 2,
      onReject,
    });
    const c = file('c.txt');

    chooseFiles(input(), [file('a.txt'), file('b.txt'), c]);

    expect(chipNames()).toEqual(['a.txt', 'b.txt']);
    expect(onReject).toHaveBeenCalledWith([{ file: c, reason: 'count' }]);
    expect(root().querySelector('[role="status"]')?.textContent).toBe(
      "c.txt wasn't added: the file limit is reached.",
    );
  });

  it('replaces the file without multiple', () => {
    const { input, chipNames } = renderUpload();

    chooseFiles(input(), file('a.txt'));
    chooseFiles(input(), file('b.txt'));

    expect(chipNames()).toEqual(['b.txt']);
    expect(input().files).toHaveLength(1);
  });
});
