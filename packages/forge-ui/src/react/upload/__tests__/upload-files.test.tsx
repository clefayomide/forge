import { vi } from 'vitest';

import { chooseFiles, file, renderUpload } from './upload.mock.tsx';

describe('upload files', () => {
  it('shows the chosen file as a chip and calls onFilesChange and onChange', async () => {
    const onFilesChange = vi.fn();
    const onChange = vi.fn();
    const { input, chipNames, root } = renderUpload({
      onFilesChange,
      onChange,
    });
    const report = file('report.pdf');

    chooseFiles(input(), report);

    expect(chipNames()).toEqual(['report.pdf']);
    expect(onFilesChange).toHaveBeenCalledWith([report]);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(root().querySelector('.forge-upload-empty')).toBeNull();
  });

  it('shows one chip per file with multiple, in a list', async () => {
    const { input, chipNames, root } = renderUpload({ multiple: true });

    chooseFiles(input(), [file('a.txt'), file('b.txt')]);

    expect(chipNames()).toEqual(['a.txt', 'b.txt']);
    expect(root().querySelector('.forge-upload-chips')?.tagName).toBe('UL');
    expect(root().querySelectorAll('li.forge-upload-chip')).toHaveLength(2);
  });

  it('shows the full name as a title, for names cut short', async () => {
    const { input, root } = renderUpload();

    chooseFiles(input(), file('a-very-long-quarterly-report.pdf'));

    expect(
      root().querySelector('.forge-upload-chip-name')?.getAttribute('title'),
    ).toBe('a-very-long-quarterly-report.pdf');
  });

  it('shows 3 chips and sums up the rest as "+N more"', async () => {
    const { input, chipNames, root } = renderUpload({ multiple: true });

    chooseFiles(
      input(),
      ['1', '2', '3', '4', '5'].map((n) => file(`${n}.txt`)),
    );

    expect(chipNames()).toEqual(['1.txt', '2.txt', '3.txt']);
    expect(root().querySelector('[data-more]')?.textContent).toBe('+2 more');
  });

  it('takes the number of chips from maxChips', async () => {
    const { input, chipNames, root } = renderUpload({
      multiple: true,
      maxChips: 1,
    });

    chooseFiles(input(), [file('a.txt'), file('b.txt')]);

    expect(chipNames()).toEqual(['a.txt']);
    expect(root().querySelector('[data-more]')?.textContent).toBe('+1 more');
  });

  it('replaces the chips when files are chosen again', async () => {
    const { input, chipNames } = renderUpload();

    chooseFiles(input(), file('a.txt'));
    chooseFiles(input(), file('b.txt'));

    expect(chipNames()).toEqual(['b.txt']);
  });

  it('opens the file chooser when the button is pressed', async () => {
    const { user, input, trigger } = renderUpload();
    const click = vi.spyOn(input(), 'click');

    await user.click(trigger());

    expect(click).toHaveBeenCalledTimes(1);
  });
});
