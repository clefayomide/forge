import { render, screen } from '@testing-library/react';

import { CloseIcon } from '../../../icons/index.ts';
import { Text } from '../../text/index.ts';

import { ButtonIcon } from '../button-icon.tsx';

describe('button icon defaults', () => {
  it('renders a ghost, medium native button with both forge classes', () => {
    render(
      <ButtonIcon aria-label="Close">
        <CloseIcon />
      </ButtonIcon>,
    );
    const button = screen.getByRole('button', { name: 'Close' });

    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveProperty('type', 'button');
    expect(button.className).toBe('forge-button forge-button-icon');
    expect(button.dataset).toMatchObject({ variant: 'ghost', size: 'md' });
    expect(button.hasAttribute('data-animation')).toBe(false);
    expect(button.firstElementChild?.getAttribute('aria-hidden')).toBe('true');
  });

  it('can be named by another element', () => {
    render(
      <>
        <Text id="close-label" render={<span />}>
          Close dialog
        </Text>
        <ButtonIcon aria-labelledby="close-label">
          <CloseIcon />
        </ButtonIcon>
      </>,
    );

    expect(screen.getByRole('button', { name: 'Close dialog' })).toBeDefined();
  });
});
