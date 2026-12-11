import { screen } from '@testing-library/react';

import { chooseFiles, file, renderUpload } from './upload.mock.tsx';

describe('upload keyboard', () => {
  it('is one tab stop (the input), then each remove button', async () => {
    const { user, input } = renderUpload({ multiple: true });
    chooseFiles(input(), [file('a.txt'), file('b.txt')]);
    input().blur();

    await user.tab();

    expect(document.activeElement).toBe(input());

    await user.tab();

    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Remove a.txt' }),
    );

    await user.tab();

    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Remove b.txt' }),
    );
  });

  it('keeps focus off the button when it is clicked, and on the input', async () => {
    const { user, input, trigger } = renderUpload();

    await user.click(trigger());

    expect(document.activeElement).toBe(input());
  });
});
