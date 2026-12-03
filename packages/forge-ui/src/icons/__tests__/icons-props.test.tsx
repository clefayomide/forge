import { render } from '@testing-library/react';
import { createRef } from 'react';

import { CloseIcon } from '../close-icon.tsx';

describe('icon props', () => {
  it('appends className to the forge class', () => {
    const { container } = render(<CloseIcon className="muted" />);

    expect(container.querySelector('svg')?.getAttribute('class')).toBe(
      'forge-icon muted',
    );
  });

  it('lets SVG props override the defaults', () => {
    const { container } = render(
      <CloseIcon width={24} height={24} strokeWidth={2} />,
    );
    const svg = container.querySelector('svg');

    expect(svg?.getAttribute('width')).toBe('24');
    expect(svg?.getAttribute('stroke-width')).toBe('2');
  });

  it('forwards the ref to the svg element', () => {
    const ref = createRef<SVGSVGElement>();
    const { container } = render(<CloseIcon ref={ref} />);

    expect(ref.current).toBe(container.querySelector('svg'));
  });

  it('has a display name for devtools', () => {
    expect(CloseIcon.displayName).toBe('CloseIcon');
  });
});
