/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import * as path from 'node:path';

// Bare specifiers that must never be bundled into Forge (peers and their subpaths).
const external = [/^react($|\/)/, /^react-dom($|\/)/, /^@base-ui\/react($|\/)/];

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
        'utils/index': 'src/utils/index.ts',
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
