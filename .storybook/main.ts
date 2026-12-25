import path from 'node:path'
import { fileURLToPath } from 'node:url'
import stylex from '@stylexjs/unplugin'
import type { StorybookConfig } from '@storybook/react-vite'
import { mergeConfig } from 'vite'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  staticDirs: ['../public'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  async viteFinal(config) {
    return mergeConfig(config, {
      plugins: [
        stylex.vite({
          useCSSLayers: true,
          dev: true,
          runtimeInjection: false,
          treeshakeCompensation: true,
          aliases: {
            '@/*': [path.resolve(dirname, '../src/*')],
          },
          unstable_moduleResolution: {
            type: 'commonJS',
            rootDir: path.resolve(dirname, '..'),
          },
        }),
      ],
      resolve: {
        alias: {
          '@': path.resolve(dirname, '../src'),
          'next/link': path.resolve(dirname, './mocks/link.tsx'),
          'next/navigation': path.resolve(dirname, './mocks/navigation.ts'),
          'next/dynamic': path.resolve(dirname, './mocks/dynamic.tsx'),
        },
      },
    })
  },
}

export default config
