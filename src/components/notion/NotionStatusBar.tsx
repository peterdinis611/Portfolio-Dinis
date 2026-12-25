import * as stylex from '@stylexjs/stylex'
import { type Lang, type Theme, translations } from '@/i18n/translations'
import type { PortfolioRoute } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { routeToVaultFile } from '@/lib/vault-path'
import { colors, fonts } from '@/styles/tokens.stylex'

const styles = stylex.create({
  bar: {
    display: 'flex',
    height: '1.75rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: colors.border,
    paddingInline: '0.75rem',
    fontFamily: fonts.mono,
    fontSize: 10,
    color: colors.mutedForeground,
    backgroundColor: 'var(--sidebar)',
  },
  file: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  meta: {
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    gap: '0.5rem',
  },
})

type NotionStatusBarProps = {
  lang: Lang
  theme: Theme
  route: PortfolioRoute
}

export function NotionStatusBar({ lang, theme, route }: NotionStatusBarProps) {
  const ui = translations[lang].ui
  const file = routeToVaultFile(route)

  return (
    <footer {...sx(styles.bar)}>
      <span {...sx(styles.file)}>{file}</span>
      <span {...sx(styles.meta)}>
        <span>{lang.toUpperCase()}</span>
        <span aria-hidden>·</span>
        <span>{theme === 'dark' ? ui.themeDark : ui.themeLight}</span>
      </span>
    </footer>
  )
}
