import { render } from '@testing-library/react';

import { axeViolations } from '../../../tooling/axe/index.ts';

import { allIcons } from './icons.mock.ts';

describe('icon accessibility', () => {
  it('has no axe violations, decorative or labelled', async () => {
    const { container } = render(
      <main>
        {allIcons.map(([name, Icon]) => (
          <p key={name}>
            <Icon /> {name}
            <Icon aria-label={name} />
          </p>
        ))}
      </main>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
