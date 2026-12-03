export interface BadgeProps {
  /** Visual style. */
  variant?: 'solid' | 'outline';
  /** Emphasis, written out of order. */
  level?: 3 | 1 | 2;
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
