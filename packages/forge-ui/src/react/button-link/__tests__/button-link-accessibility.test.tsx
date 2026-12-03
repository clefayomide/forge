import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { ExternalLinkIcon } from '../../../icons/index.ts';
import { BUTTON_VARIANTS } from '../../button/constants.ts';
import { Flex } from '../../flex/index.ts';

import { ButtonLink } from '../button-link.tsx';

describe('button link accessibility', () => {
  it('has no axe violations in any variant', async () => {
    const { container } = render(
      <Flex render={<main />} direction="column" gap="sm">
        {BUTTON_VARIANTS.map((variant) => (
          <ButtonLink key={variant} href={`/${variant}`} variant={variant}>
            {variant}
          </ButtonLink>
        ))}
        <ButtonLink
          href="https://example.com/docs"
          target="_blank"
          rel="noreferrer"
          endIcon={<ExternalLinkIcon />}
        >
          Docs (opens in a new tab)
        </ButtonLink>
      </Flex>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
