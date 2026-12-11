import { render, screen } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { Flex } from '../../flex/index.ts';
import { Label } from '../../label/index.ts';

import { UploadDropzone } from '../upload-dropzone.tsx';
import { chooseFiles, file } from './upload-dropzone.mock.tsx';

describe('upload dropzone accessibility', () => {
  it('has no axe violations empty, with files, rejected and disabled', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        <Label htmlFor="docs">Documents</Label>
        <UploadDropzone
          id="docs"
          multiple
          accept=".pdf"
          description="PDF only"
        />
        <UploadDropzone aria-label="Disabled documents" disabled />
      </Flex>,
    );
    chooseFiles(screen.getByLabelText('Documents'), [
      file('a.pdf', 'application/pdf'),
      file('b.png', 'image/png'),
    ]);

    expect(await axeViolations(container)).toEqual([]);
  });
});
