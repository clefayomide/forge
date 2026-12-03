import * as exports from '../index.ts';
import { isIconExport } from '../is-icon-export.ts';

/**
 * Every icon the `/icons` entry exports, as `[name, component]` pairs, without
 * helpers such as `createIcon`.
 */
export const allIcons = Object.entries(exports).filter(isIconExport);
