import * as stylex from '@stylexjs/stylex'
import {
  BookMarked,
  BookOpen,
  Building2,
  ClipboardList,
  FlaskConical,
  HeartPulse,
  KeyRound,
  NotepadText,
  type PulsoIcon,
  Sparkles,
  Zap,
} from '@/components/icons/pulso'
import { getProjectMeta, type ProjectIconTone } from '@/data/portfolio-meta'
import { sx } from '@/lib/sx'

const projectIcons: Record<string, PulsoIcon> = {
  Building2,
  ClipboardList,
  HeartPulse,
  KeyRound,
  FlaskConical,
  BookMarked,
  NotepadText,
  Sparkles,
  Zap,
  BookOpen,
}

const styles = stylex.create({
  box: {
    display: 'inline-flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blue: {
    backgroundColor: {
      default: 'rgba(35,131,226,0.14)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(35,131,226,0.22)',
    },
    color: {
      default: '#2383e2',
      [stylex.when.ancestor('[class~="dark"]')]: '#6cb5f9',
    },
  },
  green: {
    backgroundColor: {
      default: 'rgba(15,123,108,0.14)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(15,123,108,0.22)',
    },
    color: {
      default: '#0f7b6c',
      [stylex.when.ancestor('[class~="dark"]')]: '#4dab9a',
    },
  },
  orange: {
    backgroundColor: {
      default: 'rgba(217,115,13,0.14)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(217,115,13,0.22)',
    },
    color: {
      default: '#c77100',
      [stylex.when.ancestor('[class~="dark"]')]: '#ffa344',
    },
  },
  purple: {
    backgroundColor: {
      default: 'rgba(105,64,165,0.14)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(105,64,165,0.22)',
    },
    color: {
      default: '#6940a5',
      [stylex.when.ancestor('[class~="dark"]')]: '#9a6dd7',
    },
  },
  pink: {
    backgroundColor: {
      default: 'rgba(173,26,114,0.12)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(173,26,114,0.2)',
    },
    color: {
      default: '#ad1a72',
      [stylex.when.ancestor('[class~="dark"]')]: '#e255a1',
    },
  },
  yellow: {
    backgroundColor: {
      default: 'rgba(233,168,0,0.16)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(233,168,0,0.2)',
    },
    color: {
      default: '#9a6700',
      [stylex.when.ancestor('[class~="dark"]')]: '#ffdc49',
    },
  },
  red: {
    backgroundColor: {
      default: 'rgba(224,62,62,0.12)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(224,62,62,0.2)',
    },
    color: {
      default: '#e03e3e',
      [stylex.when.ancestor('[class~="dark"]')]: '#ff7369',
    },
  },
  gray: {
    backgroundColor: {
      default: 'rgba(55,53,47,0.08)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.08)',
    },
    color: {
      default: 'rgba(55,53,47,0.65)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.75)',
    },
  },
  xs: { height: '1.25rem', width: '1.25rem', borderRadius: 5 },
  sm: { height: '1.75rem', width: '1.75rem', borderRadius: 6 },
  md: { height: '2.5rem', width: '2.5rem', borderRadius: 10 },
  lg: { height: 72, width: 72, borderRadius: 14 },
  iconXs: { height: '0.75rem', width: '0.75rem' },
  iconSm: { height: '0.875rem', width: '0.875rem' },
  iconMd: { height: '1.25rem', width: '1.25rem' },
  iconLg: { height: '2.25rem', width: '2.25rem' },
})

const toneStyle: Record<ProjectIconTone, (typeof styles)[ProjectIconTone]> = {
  blue: styles.blue,
  green: styles.green,
  orange: styles.orange,
  purple: styles.purple,
  pink: styles.pink,
  yellow: styles.yellow,
  red: styles.red,
  gray: styles.gray,
}

const sizeClass = {
  xs: { box: styles.xs, icon: styles.iconXs },
  sm: { box: styles.sm, icon: styles.iconSm },
  md: { box: styles.md, icon: styles.iconMd },
  lg: { box: styles.lg, icon: styles.iconLg },
} as const

type ProjectIconProps = {
  projectId: string
  size?: keyof typeof sizeClass
  className?: string
}

export function ProjectIcon({ projectId, size = 'sm', className }: ProjectIconProps) {
  const meta = getProjectMeta(projectId)
  const Icon = projectIcons[meta.lucide] ?? BookMarked
  const dims = sizeClass[size]

  return (
    <span {...sx(styles.box, dims.box, toneStyle[meta.tone], className)} aria-hidden>
      <Icon {...sx(dims.icon)} strokeWidth={size === 'lg' ? 1.75 : 2} />
    </span>
  )
}
