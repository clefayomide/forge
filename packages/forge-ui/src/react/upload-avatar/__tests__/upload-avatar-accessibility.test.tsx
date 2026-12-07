import { render, screen } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { Flex } from '../../flex/index.ts';
import { Label } from '../../label/index.ts';

import { UploadAvatar } from '../upload-avatar.tsx';
import { chooseFiles, file } from './upload-avatar.mock.tsx';

describe('upload avatar accessibility', () => {
  it('has no axe violations empty, with an image and disabled', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        <Label htmlFor="photo">Profile photo</Label>
        <UploadAvatar id="photo" />
        <UploadAvatar aria-label="Logo" shape="square" />
        <UploadAvatar aria-label="Disabled photo" disabled />
      </Flex>,
    );
    chooseFiles(
      screen.getByLabelText('Profile photo'),
      file('me.png', 'image/png'),
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
