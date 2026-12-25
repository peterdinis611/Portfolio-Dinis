import * as stylex from '@stylexjs/stylex'
import type { CSSProperties } from 'react'
import { BrandIcon } from '@/components/icons/BrandIcon'
import type { TechItem } from '@/data/technologies'
import { getTechIconPresentation } from '@/data/technologies'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'

const styles = stylex.create({
  chip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    borderRadius: '0.25rem',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
    backgroundColor: 'color-mix(in srgb, var(--card) 40%, transparent)',
    paddingInline: '0.5rem',
    paddingBlock: '0.375rem',
    fontSize: 12,
    fontWeight: 500,
    color: colors.foreground,
  },
  iconWrap: {
    display: 'flex',
    width: '1.75rem',
    height: '1.75rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.25rem',
    boxShadow: '0 0 0 1px var(--border)',
  },
  brand: {
    display: 'block',
    flexShrink: 0,
  },
  name: {
    lineHeight: 1.25,
  },
})

type TechIconChipProps = {
  item: TechItem
  className?: string
}

export function TechIconChip({ item, className }: TechIconChipProps) {
  const icon = getTechIconPresentation(item)

  return (
    <li {...sx(styles.chip, 'tech-chip', className)}>
      <span {...sx(styles.iconWrap)} style={{ backgroundColor: icon.brand } as CSSProperties}>
        <BrandIcon
          slug={item.icon}
          color={icon.iconColor}
          size={18}
          className={sx(styles.brand).className}
          label={item.name}
        />
      </span>
      <span {...sx(styles.name)}>{item.name}</span>
    </li>
  )
}
