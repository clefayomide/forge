import type { SVGProps } from 'react';

export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  'ref' | 'children'
> {
  /**
   * Accessible name. Without `aria-label` or `aria-labelledby` the icon is
   * decorative and hidden from assistive technology.
   */
  'aria-label'?: string | undefined;
}
