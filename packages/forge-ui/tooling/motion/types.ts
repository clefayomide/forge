// Types for the motion checks in index.ts.

export interface AnimationRules {
  /** `data-animation` values styled outside the reduced-motion block. */
  readonly motion: readonly string[];
  /** `data-animation` values whose reduced-motion rule stops the movement (`transform`, `animation` or `transition: none`, or `display: none`). */
  readonly reducedMotion: readonly string[];
}
