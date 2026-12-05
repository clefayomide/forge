/// <reference types='vitest/config' />
import { defineConfig } from 'vite';

// Checks on the built package (dist/): tree-shaking and 'use client'. Run by
// the `test-build` target, which depends on `build`. They stay out of `test`,
// which runs on source and must not need a build first.
export default defineConfig({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/packages/forge-ui-build',
  test: {
    name: 'forge-ui-build',
    watch: false,
    globals: true,
    environment: 'node',
    include: ['__tests__/build-output-*.test.ts'],
    reporters: ['default'],
  },
});
