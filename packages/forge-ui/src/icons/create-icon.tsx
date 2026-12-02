import { forwardRef } from 'react';

import { cn } from '../utils/index.ts';

import type { IconProps } from './types.ts';

/**
 * Builds an icon component from SVG path data drawn on a 16×16 grid. Every
 * icon shares the same defaults: `1em` square, `currentColor` stroke, and
 * hidden from assistive technology unless it is given an accessible name.
 */
export function createIcon(name: string, d: string) {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
    { className, ...props },
    ref,
  ) {
    const labelled =
      props['aria-label'] !== undefined ||
      props['aria-labelledby'] !== undefined;

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 16 16"
        width="1em"
        height="1em"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
        aria-hidden={labelled ? undefined : true}
        role={labelled ? 'img' : undefined}
        {...props}
        ref={ref}
        className={cn('forge-icon', className)}
        data-icon={name}
      >
        <path d={d} />
      </svg>
    );
  });

  Icon.displayName = `${name}Icon`;

  return Icon;
}
