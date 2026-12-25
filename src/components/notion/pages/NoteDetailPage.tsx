'use client'

import * as stylex from '@stylexjs/stylex'
import { useEffect, useState } from 'react'
import { Check, Link2, Share2 } from '@/components/icons/pulso'
import { useToast } from '@/components/ui/Toast'
import { getNote, getRelatedNotes } from '@/data/notes'
import { getNoteCover } from '@/data/page-covers'
import type { Lang } from '@/i18n/translations'
import { translations } from '@/i18n/translations'
import { extractNoteToc } from '@/lib/note-blocks'
import { formatEpisodeCode, getNextEpisode } from '@/lib/note-episodes'
import { getAdjacentNotes, noteHref, pageHref } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'
import { BackLink, PageShell, PageTitle, TagList } from '../blocks'
import { MotionSection } from '../motion'
import { NoteBody } from '../notes/NoteBody'
import { NoteReadingProgress } from '../notes/NoteReadingProgress'
import { NoteToc } from '../notes/NoteToc'
import { PageCover } from '../PageCover'
import { NotFoundPage } from './NotFoundPage'

const styles = stylex.create({
  meta: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: 12,
    color: colors.mutedForeground,
  },
  actions: {
    marginTop: '0.75rem',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.5rem',
  },
  actionGroup: {
    display: 'flex',
    width: '100%',
    alignItems: 'center',
    gap: '0.375rem',
    '@media (min-width: 640px)': {
      marginLeft: 'auto',
      width: 'auto',
    },
  },
  actionBtn: {
    display: 'inline-flex',
    height: '2rem',
    alignItems: 'center',
    gap: '0.375rem',
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
    paddingInline: '0.625rem',
    fontSize: 12,
    fontWeight: 500,
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': colors.muted,
    },
    transitionProperty: 'color, background-color',
    transitionDuration: '150ms',
  },
  bodySection: {
    marginTop: '1.5rem',
  },
  tocMobile: {
    marginBottom: '1.5rem',
    '@media (min-width: 1024px)': {
      display: 'none',
    },
  },
  layout: {
    display: 'grid',
    gap: '2rem',
    '@media (min-width: 1024px)': {
      gridTemplateColumns: 'minmax(0,1fr) 220px',
    },
  },
  bodyMax: {
    maxWidth: '42rem',
  },
  tocAside: {
    display: 'none',
    '@media (min-width: 1024px)': {
      display: 'block',
    },
  },
  sticky: {
    position: 'sticky',
    top: '1rem',
  },
  nextSection: {
    marginTop: '2.5rem',
  },
  relatedSection: {
    marginTop: '2.5rem',
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: colors.border,
    paddingTop: '1.5rem',
  },
  relatedTitle: {
    marginBottom: '0.75rem',
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.025em',
    color: colors.mutedForeground,
    textTransform: 'uppercase',
  },
  relatedGrid: {
    display: 'grid',
    gap: '0.5rem',
    '@media (min-width: 640px)': {
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    },
  },
  relatedCard: {
    display: 'flex',
    height: '100%',
    flexDirection: 'column',
    borderRadius: 10,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: colors.border,
      ':hover': 'color-mix(in srgb, var(--primary) 40%, transparent)',
    },
    paddingInline: '0.75rem',
    paddingBlock: '0.75rem',
    transitionProperty: 'border-color',
    transitionDuration: '150ms',
  },
  relatedIcon: {
    marginBottom: '0.5rem',
    fontSize: 18,
  },
  relatedName: {
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: 2,
    fontSize: 13,
    fontWeight: 500,
    color: {
      default: colors.foreground,
      [stylex.when.ancestor(':hover')]: 'var(--link)',
    },
  },
  relatedMeta: {
    marginTop: '0.25rem',
    fontSize: 11,
    color: colors.mutedForeground,
  },
  pager: {
    marginTop: '2rem',
    display: 'grid',
    gap: '0.75rem',
    borderTopWidth: 1,
    borderTopStyle: 'solid',
    borderTopColor: colors.border,
    paddingTop: '1.5rem',
    '@media (min-width: 640px)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    },
  },
  pagerLink: {
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: colors.border,
      ':hover': 'color-mix(in srgb, var(--primary) 40%, transparent)',
    },
    paddingInline: '0.875rem',
    paddingBlock: '0.75rem',
    fontSize: 13,
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
    transitionProperty: 'color, border-color',
    transitionDuration: '150ms',
  },
  pagerNext: {
    textAlign: 'right',
  },
  pagerLabel: {
    marginBottom: '0.25rem',
    display: 'block',
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: '0.025em',
    textTransform: 'uppercase',
    opacity: 0.7,
  },
  pagerTitle: {
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: 2,
    fontWeight: 500,
    color: colors.foreground,
  },
})

function notePathUrl(lang: Lang, noteId: string, hash?: string) {
  const path = noteHref(lang, noteId)
  return `${path}${hash ? `#${hash}` : ''}`
}

export function NoteDetailPage({ lang, noteId }: { lang: Lang; noteId: string }) {
  const ui = translations[lang].ui
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)
  const note = getNote(noteId)

  const blocks = note?.body[lang] ?? []
  const toc = extractNoteToc(blocks)

  useEffect(() => {
    if (!note) return
    const hash = window.location.hash.replace(/^#/, '')
    if (!hash) return
    const pane = document.getElementById('main-content')
    const el = document.getElementById(hash)
    if (!pane || !el) return
    requestAnimationFrame(() => {
      pane.scrollTo({ top: Math.max(0, el.offsetTop - 88), behavior: 'smooth' })
    })
  }, [note])

  if (!note) {
    return <NotFoundPage lang={lang} attemptedPath={`notes/${noteId}`} />
  }

  const { prev, next } = getAdjacentNotes(noteId)
  const related = getRelatedNotes(noteId, 3)
  const cover = getNoteCover(note.cover)
  const nextEpisode = getNextEpisode(noteId)
  const episode = formatEpisodeCode(noteId)
  const nextUpLabel = lang === 'sk' ? 'Next up' : 'Next up'

  const absoluteShareUrl = () => {
    const hash = window.location.hash.replace(/^#/, '')
    const path = notePathUrl(lang, noteId, hash || undefined)
    return `${window.location.origin}${path}`
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(absoluteShareUrl())
      setCopied(true)
      toast({ title: ui.notesLinkCopied })
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      toast({ title: ui.notesLinkCopyFailed })
    }
  }

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: note.title[lang],
          text: note.summary[lang],
          url: absoluteShareUrl(),
        })
        return
      } catch {
        /* cancelled */
      }
    }
    await copyLink()
  }

  return (
    <PageShell cover={<PageCover cover={cover} accent={note.accent} />}>
      <NoteReadingProgress accent={note.accent} />

      <MotionSection>
        <BackLink href={pageHref(lang, 'notes')}>{ui.notesBack}</BackLink>
        <p className="streaming-episode-kicker">
          {episode}
          <span aria-hidden> · </span>
          {ui.notesReading.replace('{min}', String(note.readingMinutes))}
        </p>
        <PageTitle
          icon={note.icon}
          meta={
            <span {...sx(styles.meta)}>
              <time dateTime={note.date}>{note.date}</time>
              <span aria-hidden>·</span>
              <span>{ui.notesReading.replace('{min}', String(note.readingMinutes))}</span>
              <span aria-hidden>·</span>
              <span>{ui.notesWords.replace('{count}', String(note.wordCount))}</span>
            </span>
          }
          description={note.summary[lang]}
        >
          {note.title[lang]}
        </PageTitle>
        <div {...sx(styles.actions)}>
          <TagList tags={note.tags} />
          <div {...sx(styles.actionGroup)}>
            <button type="button" onClick={() => void copyLink()} {...sx(styles.actionBtn)}>
              {copied ? <Check {...sx(shared.iconXs)} /> : <Link2 {...sx(shared.iconXs)} />}
              {ui.notesCopyLink}
            </button>
            <button type="button" onClick={() => void share()} {...sx(styles.actionBtn)}>
              <Share2 {...sx(shared.iconXs)} />
              {ui.notesShare}
            </button>
          </div>
        </div>
      </MotionSection>

      <MotionSection delay={0.05} className={sx(styles.bodySection).className}>
        <div {...sx(styles.tocMobile)}>
          <NoteToc items={toc} title={ui.notesToc} />
        </div>
        <div {...sx(styles.layout, 'note-layout')}>
          <NoteBody blocks={blocks} className={sx(styles.bodyMax).className} />
          <aside {...sx(styles.tocAside)}>
            <div {...sx(styles.sticky)}>
              <NoteToc items={toc} title={ui.notesToc} />
            </div>
          </aside>
        </div>
      </MotionSection>

      {nextEpisode ? (
        <MotionSection delay={0.06} className={sx(styles.nextSection).className}>
          <a
            href={noteHref(lang, nextEpisode.id)}
            className="streaming-nextup streaming-nextup--compact"
          >
            <div className="streaming-nextup__copy">
              <span className="streaming-featured__badge">{nextUpLabel}</span>
              <p className="streaming-nextup__code">{formatEpisodeCode(nextEpisode.id)}</p>
              <h2 className="streaming-featured__title">{nextEpisode.title[lang]}</h2>
              <p className="streaming-featured__tech">
                {ui.notesReading.replace('{min}', String(nextEpisode.readingMinutes))}
              </p>
            </div>
          </a>
        </MotionSection>
      ) : null}

      {related.length > 0 ? (
        <MotionSection delay={0.07} className={sx(styles.relatedSection).className}>
          <h2 {...sx(styles.relatedTitle)}>{ui.notesRelated}</h2>
          <ul {...sx(styles.relatedGrid)}>
            {related.map((item) => (
              <li key={item.id}>
                <a
                  href={noteHref(lang, item.id)}
                  {...sx(styles.relatedCard, stylex.defaultMarker())}
                >
                  <span {...sx(styles.relatedIcon)} aria-hidden>
                    {item.icon}
                  </span>
                  <span {...sx(styles.relatedName)}>{item.title[lang]}</span>
                  <span {...sx(styles.relatedMeta)}>
                    {ui.notesReading.replace('{min}', String(item.readingMinutes))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </MotionSection>
      ) : null}

      {(prev || next) && (
        <MotionSection delay={0.08} className={sx(styles.pager).className}>
          {prev ? (
            <a href={noteHref(lang, prev.id)} {...sx(styles.pagerLink)}>
              <span {...sx(styles.pagerLabel)}>← {ui.notesPrev}</span>
              <span {...sx(styles.pagerTitle)}>{prev.title[lang]}</span>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a href={noteHref(lang, next.id)} {...sx(styles.pagerLink, styles.pagerNext)}>
              <span {...sx(styles.pagerLabel)}>{ui.notesNext} →</span>
              <span {...sx(styles.pagerTitle)}>{next.title[lang]}</span>
            </a>
          ) : null}
        </MotionSection>
      )}
    </PageShell>
  )
}
