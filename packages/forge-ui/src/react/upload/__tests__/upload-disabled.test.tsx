import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

import { Upload } from '../upload.tsx';
import { chooseFiles, file, renderUpload } from './upload.mock.tsx';

describe('upload disabled', () => {
  it('removes a file while enabled (so the next test is meaningful)', async () => {
    const { user, input, chipNames } = renderUpload();
    chooseFiles(input(), file('a.txt'));

    await user.click(screen.getByRole('button', { name: 'Remove a.txt' }));

    expect(chipNames()).toEqual([]);
  });

  it('disables the input and the button, and marks the root', () => {
    const { input, trigger, root } = renderUpload({ disabled: true });

    expect(input().disabled).toBe(true);
    expect(trigger().hasAttribute('disabled')).toBe(true);
    expect(root().hasAttribute('data-disabled')).toBe(true);
  });

  it('does not open the file chooser while disabled', async () => {
    const { user, input, trigger } = renderUpload({ disabled: true });
    const click = vi.spyOn(input(), 'click');

    await user.click(trigger());

    expect(click).not.toHaveBeenCalled();
  });

  it('keeps the files when a disabled Field disables the input', async () => {
    const user = userEvent.setup();
    const onFilesChange = vi.fn();
    const { rerender, container } = render(
      <Field.Root>
        <Upload aria-label="Docs" onFilesChange={onFilesChange} />
      </Field.Root>,
    );
    chooseFiles(screen.getByLabelText('Docs'), file('a.txt'));
    rerender(
      <Field.Root disabled>
        <Upload aria-label="Docs" onFilesChange={onFilesChange} />
      </Field.Root>,
    );

    await user.click(screen.getByRole('button', { name: 'Remove a.txt' }));

    expect(container.querySelectorAll('.forge-upload-chip')).toHaveLength(1);
    expect(onFilesChange).toHaveBeenCalledTimes(1);
  });
});
