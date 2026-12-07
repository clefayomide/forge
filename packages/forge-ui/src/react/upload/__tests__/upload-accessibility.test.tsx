import { render, screen } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { Flex } from '../../flex/index.ts';
import { Label } from '../../label/index.ts';

import { Upload } from '../upload.tsx';
import { chooseFiles, file } from './upload.mock.tsx';

describe('upload accessibility', () => {
  it('has no axe violations empty, with files and disabled', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        <Label htmlFor="resume">Resume</Label>
        <Upload id="resume" />
        <Label htmlFor="photos">Photos</Label>
        <Upload id="photos" multiple maxChips={1} />
        <Upload aria-label="Disabled upload" disabled />
      </Flex>,
    );
    chooseFiles(screen.getByLabelText('Photos'), [
      file('a.png'),
      file('b.png'),
    ]);

    expect(await axeViolations(container)).toEqual([]);
  });
});
