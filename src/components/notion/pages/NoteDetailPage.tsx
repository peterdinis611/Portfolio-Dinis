'use client'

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
import { BackLink, PageShell, PageTitle, TagList } from '../blocks'
import { MotionSection } from '../motion'
import { NoteBody } from '../notes/NoteBody'
import { NoteReadingProgress } from '../notes/NoteReadingProgress'
import { NoteToc } from '../notes/NoteToc'
import { PageCover } from '../PageCover'
import { NotFoundPage } from './NotFoundPage'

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
            <span className="flex flex-wrap items-center gap-2 text-[12px] text-muted-foreground">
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
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <TagList tags={note.tags} />
          <div className="flex w-full items-center gap-1.5 sm:ml-auto sm:w-auto">
            <button
              type="button"
              onClick={() => void copyLink()}
              className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-border px-2.5 text-[12px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
              {ui.notesCopyLink}
            </button>
            <button
              type="button"
              onClick={() => void share()}
              className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-border px-2.5 text-[12px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Share2 className="h-3.5 w-3.5" />
              {ui.notesShare}
            </button>
          </div>
        </div>
      </MotionSection>

      <MotionSection delay={0.05} className="mt-6">
        <div className="mb-6 lg:hidden">
          <NoteToc items={toc} title={ui.notesToc} />
        </div>
        <div className="note-layout grid gap-8 lg:grid-cols-[minmax(0,1fr)_220px]">
          <NoteBody blocks={blocks} className="max-w-2xl" />
          <aside className="hidden lg:block">
            <div className="sticky top-4">
              <NoteToc items={toc} title={ui.notesToc} />
            </div>
          </aside>
        </div>
      </MotionSection>

      {nextEpisode ? (
        <MotionSection delay={0.06} className="mt-10">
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
        <MotionSection delay={0.07} className="mt-10 border-t border-border pt-6">
          <h2 className="mb-3 text-[13px] font-semibold tracking-wide text-muted-foreground uppercase">
            {ui.notesRelated}
          </h2>
          <ul className="grid gap-2 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.id}>
                <a
                  href={noteHref(lang, item.id)}
                  className="group flex h-full flex-col rounded-[10px] border border-border px-3 py-3 transition-colors hover:border-[color-mix(in_srgb,var(--primary)_40%,transparent)]"
                >
                  <span className="mb-2 text-[18px]" aria-hidden>
                    {item.icon}
                  </span>
                  <span className="line-clamp-2 text-[13px] font-medium text-foreground group-hover:text-[var(--link)]">
                    {item.title[lang]}
                  </span>
                  <span className="mt-1 text-[11px] text-muted-foreground">
                    {ui.notesReading.replace('{min}', String(item.readingMinutes))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </MotionSection>
      ) : null}

      {(prev || next) && (
        <MotionSection
          delay={0.08}
          className="mt-8 grid gap-3 border-t border-border pt-6 sm:grid-cols-2"
        >
          {prev ? (
            <a
              href={noteHref(lang, prev.id)}
              className="rounded-[8px] border border-border px-3.5 py-3 text-[13px] text-muted-foreground transition-colors hover:border-[color-mix(in_srgb,var(--primary)_40%,transparent)] hover:text-foreground"
            >
              <span className="mb-1 block text-[11px] font-medium tracking-wide uppercase opacity-70">
                ← {ui.notesPrev}
              </span>
              <span className="line-clamp-2 font-medium text-foreground">{prev.title[lang]}</span>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a
              href={noteHref(lang, next.id)}
              className="rounded-[8px] border border-border px-3.5 py-3 text-right text-[13px] text-muted-foreground transition-colors hover:border-[color-mix(in_srgb,var(--primary)_40%,transparent)] hover:text-foreground"
            >
              <span className="mb-1 block text-[11px] font-medium tracking-wide uppercase opacity-70">
                {ui.notesNext} →
              </span>
              <span className="line-clamp-2 font-medium text-foreground">{next.title[lang]}</span>
            </a>
          ) : null}
        </MotionSection>
      )}
    </PageShell>
  )
}
