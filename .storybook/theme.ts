import { create } from 'storybook/theming'

export const disneyTheme = create({
  base: 'dark',
  brandTitle: 'Peter Dinis',
  brandUrl: '/',
  brandTarget: '_self',

  colorPrimary: '#6ea8ff',
  colorSecondary: '#8eb8ff',

  appBg: '#040714',
  appContentBg: '#040714',
  appPreviewBg: '#040714',
  appBorderColor: 'rgba(255, 255, 255, 0.1)',
  appBorderRadius: 10,

  textColor: 'rgba(255, 255, 255, 0.92)',
  textInverseColor: '#040714',
  textMutedColor: 'rgba(255, 255, 255, 0.55)',

  barTextColor: 'rgba(255, 255, 255, 0.7)',
  barSelectedColor: '#ffffff',
  barHoverColor: '#8eb8ff',
  barBg: '#070d22',

  inputBg: '#0e1733',
  inputBorder: 'rgba(255, 255, 255, 0.12)',
  inputTextColor: 'rgba(255, 255, 255, 0.92)',
  inputBorderRadius: 8,

  fontBase: '"Plus Jakarta Sans", ui-sans-serif, sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
})
