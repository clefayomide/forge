import type { SPACE_SIZES } from './index.ts';

/** A named size of the spacing scale: `md` is `--forge-space-4` (1rem). */
export type SpaceSize = (typeof SPACE_SIZES)[number];
