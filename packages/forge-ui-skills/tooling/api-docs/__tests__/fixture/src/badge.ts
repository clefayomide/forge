// Like Button's and Text's sizes: BADGE_DENSITIES creates 'md' and 'sm'
// first, so TypeScript orders the size union by first use
// (`"md" | "sm" | "xs"`), not as BADGE_SIZES lists it.
export const BADGE_DENSITIES = ['md', 'sm'] as const;

export const BADGE_SIZES = ['xs', 'sm', 'md'] as const;

export interface BadgeProps {
  /** Spacing. */
  density?: (typeof BADGE_DENSITIES)[number];
  /** Visual style. */
  variant?: 'solid' | 'outline';
  /** Emphasis, written out of order. */
  level?: 3 | 1 | 2;
  /** Size, in the order BADGE_SIZES lists it. */
  size?: (typeof BADGE_SIZES)[number];
  /** Text shown in the badge. */
  label: string;
  /** Extra class names | merged with the badge class. */
  className?: string;
}

/** A short status label. */
export function Badge({ variant = 'solid', label }: BadgeProps): null {
  void variant;
  void label;
  return null;
}
