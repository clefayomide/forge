/// <reference types='vitest' />
import react from '@vitejs/plugin-react';
import { existsSync, readdirSync } from 'node:fs';
import * as path from 'node:path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { configDefaults } from 'vitest/config';

// Bare specifiers that must never be bundled into Forge (peers and their subpaths).
const external = [/^react($|\/)/, /^react-dom($|\/)/, /^@base-ui\/react($|\/)/];

// One entry per component folder, so every `./react/<name>` subpath has its
// own index.js (preserveModules alone drops re-export-only modules). Only
// folders with an index.ts are components; other folders are left alone.
const reactDir = path.join(import.meta.dirname, 'src/react');
const componentEntries = Object.fromEntries(
  readdirSync(reactDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .filter((entry) => existsSync(path.join(reactDir, entry.name, 'index.ts')))
    .map((entry) => [
      `react/${entry.name}/index`,
      `src/react/${entry.name}/index.ts`,
    ]),
);

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/packages/forge-ui',
  plugins: [
    react(),
    dts({
      entryRoot: 'src',
      tsconfigPath: path.join(import.meta.dirname, 'tsconfig.lib.json'),
    }),
  ],
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    cssCodeSplit: true,
    lib: {
      entry: {
        'react/index': 'src/react/index.ts',
        ...componentEntries,
        'icons/index': 'src/icons/index.ts',
        'utils/index': 'src/utils/index.ts',
        'theme-script/index': 'src/theme-script/index.ts',
        styles: 'src/styles/index.css',
      },
      formats: ['es' as const],
    },
    rolldownOptions: {
      external,
      output: {
        // One output file per source module keeps per-component imports tree-shakeable.
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
  test: {
    name: 'forge-ui',
    watch: false,
    globals: true,
    environment: 'happy-dom',
    css: false,
    include: [
      'src/**/__tests__/**/*.test.{ts,tsx}',
      '__tests__/**/*.test.{ts,tsx}',
      'docs/**/__tests__/**/*.test.{ts,tsx}',
      'tooling/**/__tests__/**/*.test.ts',
    ],
    // Checks on dist/ run in `test-build` (vitest.build.config.mts), after a build.
    exclude: [...configDefaults.exclude, '__tests__/build-output-*.test.ts'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: './test-output/vitest/coverage',
      provider: 'v8' as const,
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/__tests__/**', 'src/**/*.stories.tsx'],
      thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 },
    },
  },
}));
