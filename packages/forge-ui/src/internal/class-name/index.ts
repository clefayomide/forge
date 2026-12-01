import { cn } from '../../utils/cn/index.ts';

import type { ClassNameProp } from './types.ts';

/**
 * Prepends a component's `forge-<name>` class to the consumer's `className`,
 * whether that is a string or a function of the component state.
 */
export function withForgeClass<State>(
  forgeClass: string,
  className: ClassNameProp<State>,
): (state: State) => string {
  return (state) =>
    cn(
      forgeClass,
      typeof className === 'function' ? className(state) : className,
    );
}
