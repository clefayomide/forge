/// <reference types='vitest/config' />
import { createRequire } from 'node:module';
import { dirname } from 'node:path';
import { defineConfig } from 'vite';

import baseConfig from './vite.config.mts';

// The peer range promises React 18, so the component tests also run against it.
// `react-18` and `react-dom-18` are npm aliases of React 18. This alias covers
// modules Vite transforms (Forge's source, the tests); `tooling/react18/setup.ts`
// covers packages Node loads directly (React DOM, Base UI's CommonJS deps).
const require = createRequire(import.meta.url);
const packageDir = (name: string) =>
  dirname(require.resolve(`${name}/package.json`));

const base = baseConfig({ command: 'serve', mode: 'test' });

export default defineConfig({
  ...base,
  resolve: {
    alias: [
      { find: /^react-dom(?=$|\/)/, replacement: packageDir('react-dom-18') },
      { find: /^react(?=$|\/)/, replacement: packageDir('react-18') },
    ],
  },
  test: {
    ...base.test,
    name: 'forge-ui-react18',
    include: [
      'src/react/**/__tests__/**/*.test.{ts,tsx}',
      'src/icons/__tests__/**/*.test.{ts,tsx}',
    ],
    setupFiles: ['./tooling/react18/setup.ts'],
    coverage: { enabled: false },
  },
});
