import { render } from '@testing-library/react';

import { axeViolations } from '../../../tooling/axe/index.ts';
import { Flex } from '../../react/flex/index.ts';
import { Text } from '../../react/text/index.ts';

import { allIcons } from './icons.mock.ts';

describe('icon accessibility', () => {
  it('has no axe violations, decorative or labelled', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column">
        {allIcons.map(([name, Icon]) => (
          <Text key={name}>
            <Icon /> {name}
            <Icon aria-label={name} />
          </Text>
        ))}
      </Flex>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
