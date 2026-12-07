import { Field } from '@base-ui/react/field';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { UploadDropzone } from '../upload-dropzone.tsx';
import { chooseFiles, file } from './upload-dropzone.mock.tsx';

describe('upload dropzone field', () => {
  it('is labelled by the Field, and validated by it', async () => {
    const user = userEvent.setup();
    render(
      <Field.Root validationMode="onChange">
        <Field.Label>Contract</Field.Label>
        <UploadDropzone required />
        <Field.Error match="valueMissing">Add the contract.</Field.Error>
      </Field.Root>,
    );
    const input = screen.getByLabelText('Contract');
    chooseFiles(input, file('contract.pdf'));

    expect(input.hasAttribute('data-invalid')).toBe(false);

    await user.click(
      screen.getByRole('button', { name: 'Remove contract.pdf' }),
    );

    expect(input.hasAttribute('data-invalid')).toBe(true);
    expect(screen.getByText('Add the contract.')).toBeDefined();
  });
});
