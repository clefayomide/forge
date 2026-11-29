import type { ClassValue } from './types.js';

/**
 * Joins class names, skipping falsy values, so conditional classes stay
 * readable: `cn('forge-button', isActive && 'is-active', className)`.
 *
 * It does not merge or dedupe conflicting classes. Forge styles live in a
 * cascade layer, so a consumer's class always wins without merging.
 */
export function cn(...classes: readonly ClassValue[]): string {
  let out = '';

  for (const value of classes) {
    if (value) out = out ? `${out} ${value}` : value;
  }

  return out;
}
