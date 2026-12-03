import { render } from '@testing-library/react';

import { axeViolations } from '../../../../tooling/axe/index.ts';
import { ExternalLinkIcon } from '../../../icons/index.ts';
import { BUTTON_VARIANTS } from '../../button/constants.ts';

import { ButtonLink } from '../button-link.tsx';

describe('button link accessibility', () => {
  it('has no axe violations in any variant', async () => {
    const { container } = render(
      <main>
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
      </main>,
    );

    expect(await axeViolations(container)).toEqual([]);
  });
});
