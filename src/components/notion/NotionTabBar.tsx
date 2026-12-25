import * as stylex from '@stylexjs/stylex'
import { FileText } from '@/components/icons/pulso'
import type { PortfolioRoute } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { routeToVaultFile } from '@/lib/vault-path'
import { colors, fonts } from '@/styles/tokens.stylex'

const styles = stylex.create({
  bar: {
    display: 'flex',
    height: '2.25rem',
    flexShrink: 0,
    alignItems: 'flex-end',
    gap: 1,
    borderBottomWidth: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: colors.border,
    paddingInline: '0.5rem',
    backgroundColor: 'var(--tab-bar)',
  },
  tab: {
    display: 'flex',
    maxWidth: 'min(100%, 18rem)',
    alignItems: 'center',
    gap: '0.375rem',
    borderTopLeftRadius: '0.25rem',
    borderTopRightRadius: '0.25rem',
    borderWidth: 1,
    borderBottomWidth: 0,
    borderStyle: 'solid',
    borderColor: colors.border,
    paddingInline: '0.75rem',
    paddingBlock: '0.375rem',
    fontSize: 12,
    color: colors.foreground,
    backgroundColor: 'var(--editor-surface)',
  },
  icon: {
    width: '0.75rem',
    height: '0.75rem',
    flexShrink: 0,
    color: 'var(--link)',
  },
  file: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontFamily: fonts.mono,
  },
})

export function NotionTabBar({ route }: { route: PortfolioRoute }) {
  const file = routeToVaultFile(route)

  return (
    <div {...sx(styles.bar)} role="tablist" aria-label="Open note">
      <div role="tab" aria-selected tabIndex={0} {...sx(styles.tab)}>
        <FileText {...sx(styles.icon)} strokeWidth={2} />
        <span {...sx(styles.file)}>{file}</span>
      </div>
    </div>
  )
}
