import * as exports from '../index.ts';

/**
 * Every icon the `/icons` entry exports, as `[name, component]` pairs. Only
 * `*Icon` exports count, so a helper exported next to the icons is skipped.
 */
export const allIcons = Object.entries(exports).filter(([name]) =>
  name.endsWith('Icon'),
);
