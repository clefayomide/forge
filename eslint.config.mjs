import nx from '@nx/eslint-plugin';
import prettier from 'eslint-config-prettier';
import { createRequire } from 'node:module';

// The same plugin object Nx's React config registers (the CommonJS build's
// `default`); ESLint refuses a second, different object under the same name.
const importXModule = createRequire(import.meta.url)('eslint-plugin-import-x');
const importX = importXModule.default ?? importXModule;

const eslintConfig = [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    ignores: [
      '**/dist',
      '**/out-tsc',
      '**/test-output',
      '**/storybook-static',
      '**/vite.config.*.timestamp*',
      '**/vitest.config.*.timestamp*',
      '.claude/**',
      'plan/**',
    ],
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
          depConstraints: [
            {
              sourceTag: 'scope:forge-ui',
              onlyDependOnLibsWithTags: ['scope:forge-ui'],
            },
            {
              sourceTag: 'scope:forge-ui-skills',
              onlyDependOnLibsWithTags: ['scope:forge-ui-skills'],
            },
          ],
        },
      ],
    },
  },
  {
    // Import groups from the frontend-code-organisation skill, each sorted by
    // path and separated by one blank line: external packages (and Node
    // built-ins); then internal code, meaning Forge's own packages and other
    // modules (`../name/index.ts`); then the module's own files (`./`, and
    // `../file.ts` from its `__tests__` folder). Side-effect imports
    // (stylesheets) stay where they are, because their order can matter.
    files: [
      '**/*.ts',
      '**/*.tsx',
      '**/*.js',
      '**/*.jsx',
      '**/*.mjs',
      '**/*.mts',
    ],
    plugins: { 'import-x': importX },
    rules: {
      'import-x/order': [
        'error',
        {
          groups: [
            ['builtin', 'external'],
            ['internal', 'parent'],
            ['sibling', 'index'],
          ],
          pathGroups: [
            { pattern: '@victorolorunfemi/**', group: 'internal' },
            { pattern: '../*', group: 'sibling', position: 'before' },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
          'newlines-between': 'always',
          distinctGroup: false,
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.cts', '**/*.mts'],
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      // Relative imports name the source file (`./button.tsx`), never the
      // compiled `.js` or no extension, so every consumer resolves the types.
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex:
                '^\\.{1,2}/(?!.*\\.(?:ts|tsx|mts|css|json|mjs)(?:\\?.*)?$)',
              message:
                'Import the source file with its extension (./button.tsx, ./types.ts).',
            },
          ],
        },
      ],
    },
  },
  // Must stay last: turns off stylistic rules that conflict with Prettier.
  prettier,
];

export default eslintConfig;
