import path from 'node:path'

// Turbopack evaluates this file with a virtual import.meta.url, so cwd is the
// reliable project root for StyleX alias resolution.
const rootDir = process.cwd()
const dev = process.env.NODE_ENV !== 'production'

const stylexPluginOptions = {
  dev,
  runtimeInjection: false,
  enableInlinedConditionalMerge: true,
  treeshakeCompensation: true,
  aliases: {
    '@/*': [path.join(rootDir, 'src/*')],
  },
  unstable_moduleResolution: {
    type: 'commonJS',
    rootDir,
  },
}

const config = {
  plugins: {
    '@stylexjs/postcss-plugin': {
      include: [
        'src/**/*.{js,jsx,ts,tsx}',
        'app/**/*.{js,jsx,ts,tsx}',
        '.storybook/**/*.{js,jsx,ts,tsx}',
      ],
      babelConfig: {
        babelrc: false,
        configFile: false,
        parserOpts: {
          plugins: ['typescript', 'jsx'],
        },
        plugins: [['@stylexjs/babel-plugin', stylexPluginOptions]],
      },
      ...stylexPluginOptions,
      useCSSLayers: true,
    },
  },
}

export default config
