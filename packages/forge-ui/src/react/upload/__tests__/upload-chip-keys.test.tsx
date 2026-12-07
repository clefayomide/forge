import { screen } from '@testing-library/react';

import { chooseFiles, file, renderUpload } from './upload.mock.tsx';

describe('upload chip keys', () => {
  it('keeps the element of a chip when another chip is removed', async () => {
    const { user, input, root } = renderUpload({ multiple: true });
    chooseFiles(input(), [file('a.txt'), file('b.txt')]);
    const chipB = root().querySelectorAll('.forge-upload-chip')[1];

    await user.click(screen.getByRole('button', { name: 'Remove a.txt' }));

    expect(root().querySelector('.forge-upload-chip')).toBe(chipB);
  });
});
