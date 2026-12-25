import * as stylex from '@stylexjs/stylex'

export const shared = stylex.create({
  srOnly: {
    position: 'absolute',
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    borderWidth: 0,
  },
  printHidden: {
    '@media print': {
      display: 'none',
    },
  },
  iconXs: {
    width: '0.875rem',
    height: '0.875rem',
    flexShrink: 0,
  },
  iconSm: {
    width: '1rem',
    height: '1rem',
    flexShrink: 0,
  },
  iconMd: {
    width: '1.25rem',
    height: '1.25rem',
    flexShrink: 0,
  },
  shrink0: {
    flexShrink: 0,
  },
})
