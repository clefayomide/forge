import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../docs/**/*.mdx', '../src/**/*.@(mdx|stories.@(ts|tsx))'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {
      builder: { viteConfigPath: '.storybook/vite.config.storybook.mts' },
    },
  },
  typescript: {
    // Same docgen the skills API generator will use, so controls and skills agree.
    reactDocgen: 'react-docgen-typescript',
  },
};

export default config;
