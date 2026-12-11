import { vi } from 'vitest';

import {
  dragFilesOut,
  dragFilesOver,
  dropFiles,
  file,
  renderDropzone,
} from './upload-dropzone.mock.tsx';

describe('upload dropzone drop', () => {
  it('accepts a drag of files and highlights the area until they leave', () => {
    const { area } = renderDropzone();

    expect(dragFilesOver(area(), file('a.pdf'))).toBe(true);
    expect(area().hasAttribute('data-dragging')).toBe(true);

    dragFilesOut(area());

    expect(area().hasAttribute('data-dragging')).toBe(false);
  });

  it('adds dropped files to the input and the list', () => {
    const onFilesChange = vi.fn();
    const onChange = vi.fn();
    const { area, input, fileNames } = renderDropzone({
      multiple: true,
      onFilesChange,
      onChange,
    });
    const a = file('a.pdf');
    const b = file('b.pdf');

    dropFiles(area(), [a, b]);

    expect(fileNames()).toEqual(['a.pdf', 'b.pdf']);
    expect([...(input().files ?? [])]).toEqual([a, b]);
    expect(onFilesChange).toHaveBeenCalledWith([a, b]);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(area().hasAttribute('data-dragging')).toBe(false);
  });

  it('adds a drop to the files already chosen with multiple', () => {
    const { area, fileNames } = renderDropzone({ multiple: true });

    dropFiles(area(), file('a.pdf'));
    dropFiles(area(), file('b.pdf'));

    expect(fileNames()).toEqual(['a.pdf', 'b.pdf']);
  });

  it('checks accept on a drop, which the browser does not', () => {
    const onReject = vi.fn();
    const { area, fileNames, status } = renderDropzone({
      accept: '.pdf',
      multiple: true,
      onReject,
    });
    const png = file('photo.png', 'image/png');

    dropFiles(area(), [file('a.pdf', 'application/pdf'), png]);

    expect(fileNames()).toEqual(['a.pdf']);
    expect(onReject).toHaveBeenCalledWith([{ file: png, reason: 'type' }]);
    expect(status()).toBe(
      "photo.png wasn't added: this file type isn't accepted.",
    );
  });

  it('ignores drags and drops while disabled', () => {
    const { area, fileNames } = renderDropzone({ disabled: true });

    expect(dragFilesOver(area(), file('a.pdf'))).toBe(false);

    dropFiles(area(), file('a.pdf'));

    expect(fileNames()).toEqual([]);
  });

  it('opens the file chooser when the area is clicked', async () => {
    const { user, input, area } = renderDropzone();
    const click = vi.spyOn(input(), 'click');

    await user.click(area());

    expect(click).toHaveBeenCalledTimes(1);
  });
});
