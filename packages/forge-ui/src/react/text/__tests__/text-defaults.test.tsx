import { render, screen } from '@testing-library/react';

import { Text } from '../text.tsx';

describe('text defaults', () => {
  it('renders a paragraph at size md in the default tone', () => {
    render(<Text data-testid="text">Your plan renews monthly.</Text>);
    const text = screen.getByTestId('text');

    expect(text.tagName).toBe('P');
    expect(text.textContent).toBe('Your plan renews monthly.');
    expect(text.className).toBe('forge-text');
    expect(text.dataset).toMatchObject({ size: 'md', tone: 'default' });
    expect(text.hasAttribute('data-tabular')).toBe(false);
    expect(text.hasAttribute('data-mono')).toBe(false);
    expect(text.hasAttribute('data-animation')).toBe(false);
  });

  it('spreads other props onto the element', () => {
    render(
      <Text id="hint" data-testid="text" aria-live="polite">
        Saved
      </Text>,
    );
    const text = screen.getByTestId('text');

    expect(text.id).toBe('hint');
    expect(text.getAttribute('aria-live')).toBe('polite');
  });
});
