import { render, screen } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { Flex } from '../../flex/index.ts';
import { Label } from '../../label/index.ts';

import { UploadGallery } from '../upload-gallery.tsx';
import { chooseFiles, png } from './upload-gallery.mock.tsx';

describe('upload gallery accessibility', () => {
  it('has no axe violations empty, with images and disabled', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        <Label htmlFor="photos">Listing photos</Label>
        <UploadGallery id="photos" />
        <UploadGallery aria-label="Disabled photos" disabled />
      </Flex>,
    );
    chooseFiles(screen.getByLabelText('Listing photos'), [
      png('a.png'),
      png('b.png'),
    ]);

    expect(await axeViolations(container)).toEqual([]);
  });
});
