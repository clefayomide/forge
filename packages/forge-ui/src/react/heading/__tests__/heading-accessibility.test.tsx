import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';

import { HEADING_LEVELS } from '../constants.ts';
import { Heading } from '../heading.tsx';

describe('heading accessibility', () => {
  it('has no axe violations across levels and sizes', async () => {
    const { container } = render(
      <main>
        {HEADING_LEVELS.map((level) => (
          <Heading key={level} level={level}>
            Level {level}
          </Heading>
        ))}
        <Heading level={2} size="2xl" animation="slide-up">
          Large level 2
        </Heading>
      </main>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
