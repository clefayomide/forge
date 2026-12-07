import { screen } from '@testing-library/react';

import { chooseFiles, file, renderDropzone } from './upload-dropzone.mock.tsx';

describe('upload dropzone files', () => {
  it('lists each file with its size, in a list', () => {
    const { input, root } = renderDropzone({ multiple: true });

    chooseFiles(input(), [
      file('a.pdf', 'application/pdf', 1234),
      file('b.pdf', 'application/pdf', 20),
    ]);
    const rows = [...root().querySelectorAll('li.forge-upload-dropzone-file')];

    expect(root().querySelector('.forge-upload-list')?.tagName).toBe('UL');
    expect(rows.map((row) => row.textContent)).toEqual([
      'a.pdf1.2 KB',
      'b.pdf20 B',
    ]);
  });

  it('removes a file and moves focus to the next one', async () => {
    const { user, input, fileNames } = renderDropzone({ multiple: true });
    chooseFiles(input(), [file('a.pdf'), file('b.pdf')]);

    await user.click(screen.getByRole('button', { name: 'Remove a.pdf' }));

    expect(fileNames()).toEqual(['b.pdf']);
    expect(input().files).toHaveLength(1);
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Remove b.pdf' }),
    );
  });

  it('moves focus back to the input when the last file is removed', async () => {
    const { user, input } = renderDropzone();
    chooseFiles(input(), file('a.pdf'));

    await user.click(screen.getByRole('button', { name: 'Remove a.pdf' }));

    expect(document.activeElement).toBe(input());
  });
});
