import { render } from '@testing-library/react';

import { allIcons } from './icons.mock.ts';

describe('icon defaults', () => {
  it.each(allIcons)(
    '%s renders a decorative 1em currentColor SVG',
    (name, Icon) => {
      const { container } = render(<Icon />);
      const svg = container.querySelector('svg');

      expect(name).toMatch(/Icon$/);
      expect(svg?.getAttribute('aria-hidden')).toBe('true');
      expect(svg?.hasAttribute('role')).toBe(false);
      expect(svg?.getAttribute('focusable')).toBe('false');
      expect(svg?.getAttribute('viewBox')).toBe('0 0 16 16');
      expect(svg?.getAttribute('width')).toBe('1em');
      expect(svg?.getAttribute('stroke')).toBe('currentColor');
      expect(svg?.getAttribute('class')).toBe('forge-icon');
      expect(svg?.dataset['icon']).toBe(name.replace(/Icon$/, ''));
      expect(svg?.querySelector('path')?.getAttribute('d')).toBeTruthy();
    },
  );
});
