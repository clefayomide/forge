import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Upload } from '../upload.tsx';
import { chooseFiles, file } from './upload.mock.tsx';

describe('upload field', () => {
  it('is labelled and described by the Field', () => {
    render(
      <Field.Root>
        <Field.Label>Resume</Field.Label>
        <Upload />
        <Field.Description>PDF, up to 5 MB.</Field.Description>
      </Field.Root>,
    );
    const input = screen.getByLabelText('Resume');

    expect(input.getAttribute('type')).toBe('file');
    expect(input.getAttribute('aria-describedby')).not.toBeNull();
  });

  it('is marked invalid by Field validation, and valid once a file is chosen', async () => {
    const user = userEvent.setup();
    render(
      <Field.Root validationMode="onChange">
        <Field.Label>Resume</Field.Label>
        <Upload required />
        <Field.Error match="valueMissing">Choose a file.</Field.Error>
      </Field.Root>,
    );
    const input = screen.getByLabelText('Resume');

    chooseFiles(input, file('cv.pdf'));

    expect(input.hasAttribute('data-invalid')).toBe(false);

    await user.click(screen.getByRole('button', { name: 'Remove cv.pdf' }));

    expect(input.hasAttribute('data-invalid')).toBe(true);
    expect(screen.getByText('Choose a file.')).toBeDefined();
  });

  it('leaves the Field empty when every file of a pick is rejected', () => {
    render(
      <Field.Root validationMode="onChange">
        <Field.Label>Resume</Field.Label>
        <Upload required multiple accept=".pdf" />
      </Field.Root>,
    );
    const input = screen.getByLabelText<HTMLInputElement>('Resume');

    chooseFiles(input, file('photo.png', 'image/png'));

    // Like an Input nobody has typed in: empty and untouched, so the
    // "required" error waits for blur or submit.
    expect(input.files).toHaveLength(0);
    expect(input.hasAttribute('data-filled')).toBe(false);
    expect(input.hasAttribute('data-dirty')).toBe(false);
  });

  it('passes the settled files to onChange', () => {
    const seen: string[][] = [];
    render(
      <Upload
        aria-label="Docs"
        multiple
        onChange={(event) =>
          seen.push([...(event.currentTarget.files ?? [])].map((f) => f.name))
        }
      />,
    );
    const input = screen.getByLabelText<HTMLInputElement>('Docs');

    chooseFiles(input, file('a.txt'));
    chooseFiles(input, file('b.txt'));

    expect(seen).toEqual([['a.txt'], ['a.txt', 'b.txt']]);
  });
});
