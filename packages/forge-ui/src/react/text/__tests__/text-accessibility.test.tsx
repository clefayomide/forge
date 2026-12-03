import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { Flex } from '../../flex/index.ts';

import { TEXT_SIZES, TEXT_TONES } from '../constants.ts';
import { Text } from '../text.tsx';

describe('text accessibility', () => {
  it('has no axe violations across sizes, tones and elements', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        {TEXT_SIZES.flatMap((size) =>
          TEXT_TONES.map((tone) => (
            <Text key={`${size}-${tone}`} size={size} tone={tone}>
              {size} {tone}
            </Text>
          )),
        )}
        <Text tabular render={<span />} animation="fade-in">
          1,204
        </Text>
      </Flex>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
