import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';

/**
 * The Storybook of the Aurora app, and of the repository: the introduction
 * and the Aurora add-on's stories. It follows Plone Aurora's
 * Storybook setup: Vite, React 19, and Tailwind.
 *
 * The Volto add-on's stories are in the Volto app's Storybook, which builds
 * with Volto's webpack configuration and React 18. This one shows it as a
 * reference when `VOLTO_STORYBOOK_URL` gives its address: the repository's
 * `make storybook-start` and `make storybook-build` set it. See "Working on
 * this Storybook" in the guides.
 */
const VOLTO_STORYBOOK_URL = process.env.VOLTO_STORYBOOK_URL;

const config: StorybookConfig = {
  stories: [
    '../../packages/aurora-casestudy/.storybook/docs/*.mdx',
    {
      directory: '../../packages/aurora-casestudy/components',
      files: '**/*.stories.@(ts|tsx)',
      titlePrefix: 'Aurora add-on',
    },
  ],
  // The images of the stories: the Volto app's Storybook has them too.
  staticDirs: [{ from: '../../volto/.storybook/fixtures', to: '/fixtures' }],
  addons: [
    {
      name: '@storybook/addon-docs',
      options: {
        // The guides use tables, which plain MDX doesn't have.
        mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } },
      },
    },
    '@storybook/addon-a11y',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {
      builder: { viteConfigPath: '.storybook/vite.config.ts' },
    },
  },
  refs: VOLTO_STORYBOOK_URL
    ? { volto: { title: 'Volto add-on', url: VOLTO_STORYBOOK_URL } }
    : {},
};

export default config;
