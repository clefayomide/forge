import nx from '@nx/eslint-plugin';
import prettier from 'eslint-config-prettier';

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
