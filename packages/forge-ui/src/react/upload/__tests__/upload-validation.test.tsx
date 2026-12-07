import { vi } from 'vitest';

import { chooseFiles, file, renderUpload } from './upload.mock.tsx';

describe('upload validation', () => {
  it('adds a file that matches accept and maxSize', () => {
    const onReject = vi.fn();
    const { input, chipNames } = renderUpload({
      accept: '.pdf',
      maxSize: 100,
      onReject,
    });

    chooseFiles(input(), file('a.pdf', 'application/pdf', 50));

    expect(chipNames()).toEqual(['a.pdf']);
    expect(onReject).not.toHaveBeenCalled();
  });

  it('rejects a file of another type, keeps the current one, and says why', () => {
    const onReject = vi.fn();
    const { input, chipNames, root } = renderUpload({
      accept: '.pdf',
      onReject,
    });
    chooseFiles(input(), file('a.pdf', 'application/pdf'));
    const exe = file('setup.exe', 'application/octet-stream');

    chooseFiles(input(), exe);

    expect(chipNames()).toEqual(['a.pdf']);
    expect([...(input().files ?? [])].map((f) => f.name)).toEqual(['a.pdf']);
    expect(onReject).toHaveBeenCalledWith([{ file: exe, reason: 'type' }]);
    expect(root().querySelector('[role="status"]')?.textContent).toBe(
      "setup.exe wasn't added: this file type isn't accepted.",
    );
  });

  it('rejects a file larger than maxSize', () => {
    const onReject = vi.fn();
    const { input, chipNames } = renderUpload({ maxSize: 10, onReject });
    const big = file('big.txt', 'text/plain', 11);

    chooseFiles(input(), big);

    expect(chipNames()).toEqual([]);
    expect(onReject).toHaveBeenCalledWith([{ file: big, reason: 'size' }]);
  });

  it('clears the message once files are added', () => {
    const { input, root } = renderUpload({ maxSize: 10 });
    chooseFiles(input(), file('big.txt', 'text/plain', 11));

    chooseFiles(input(), file('ok.txt', 'text/plain', 5));

    expect(root().querySelector('[role="status"]')?.textContent).toBe('');
  });
});
