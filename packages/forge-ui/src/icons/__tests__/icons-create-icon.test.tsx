import { render } from '@testing-library/react';

import { createIcon } from '../index.ts';

describe('createIcon', () => {
  it('builds an icon with the same defaults as Forge icons', () => {
    const RocketIcon = createIcon('Rocket', 'M8 2v12');
    const { container } = render(<RocketIcon className="brand" />);
    const svg = container.querySelector('svg');

    expect(RocketIcon.displayName).toBe('RocketIcon');
    expect(svg?.dataset['icon']).toBe('Rocket');
    expect(svg?.getAttribute('class')).toBe('forge-icon brand');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 16 16');
    expect(svg?.querySelector('path')?.getAttribute('d')).toBe('M8 2v12');
  });
});
