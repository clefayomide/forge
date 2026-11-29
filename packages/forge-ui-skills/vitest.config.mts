import { defineConfig } from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/packages/forge-ui-skills',
  test: {
    name: 'forge-ui-skills',
    watch: false,
    globals: true,
    environment: 'node',
    include: [
      '__tests__/**/*.test.ts',
      'src/**/__tests__/**/*.test.ts',
      'tooling/**/__tests__/**/*.test.ts',
    ],
    reporters: ['default'],
    coverage: {
      reportsDirectory: './test-output/vitest/coverage',
      provider: 'v8' as const,
      include: ['src/**/*.ts'],
      exclude: ['src/**/__tests__/**'],
      thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 },
    },
  },
}));
