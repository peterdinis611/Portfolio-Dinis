'use client'

import * as stylex from '@stylexjs/stylex'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { Play, Rss, Search, X } from '@/components/icons/pulso'
import { CoverImage, LANDSCAPE_SIZES } from '@/components/streaming/CoverImage'
import { HubPills } from '@/components/streaming/HubPills'
import { HighlightedText } from '@/components/ui/HighlightedText'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { getNoteTags, type Note, notes } from '@/data/notes'
import { getNoteCover } from '@/data/page-covers'
import type { Lang } from '@/i18n/translations'
import { translations } from '@/i18n/translations'
import { readContinue } from '@/lib/continue-browsing'
import { getFeaturedNote, type NotesSort, sortNotes } from '@/lib/note-blocks'
import { formatEpisodeCode, getNextEpisode } from '@/lib/note-episodes'
import { filterNotes } from '@/lib/notes-search'
import { noteHref } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { NotionLink } from '../NotionLink'

const styles = stylex.create({
  selectContent: {
    minWidth: '10.5rem',
  },
  episodesHead: {
    paddingInline: '1rem',
    '@media (min-width: 640px)': {
      paddingInline: '1.5rem',
    },
    '@media (min-width: 1024px)': {
      paddingInline: '2.5rem',
    },
  },
  resetBtn: {
    marginTop: '0.75rem',
  },
  spacer: {
    height: '3rem',
  },
})

const SORTS: NotesSort[] = ['newest', 'reading', 'az']

function formatNotesCount(lang: Lang, count: number, kind: 'results' | 'articles'): string {
  if (lang === 'en') {
    const noun =
      kind === 'results'
        ? count === 1
          ? 'result'
          : 'results'
        : count === 1
          ? 'article'
          : 'articles'
    return `${count} ${noun}`
  }
  if (kind === 'results') {
    if (count === 1) return '1 výsledok'
    if (count >= 2 && count <= 4) return `${count} výsledky`
    return `${count} výsledkov`
  }
  if (count === 1) return '1 článok'
  if (count >= 2 && count <= 4) return `${count} články`
  return `${count} článkov`
}

function parseNotesParams(searchParams: URLSearchParams): {
  q: string
  tag: string | null
  sort: NotesSort
} {
  const sortParam = searchParams.get('sort')
  const sort = SORTS.includes(sortParam as NotesSort) ? (sortParam as NotesSort) : 'newest'
  return {
    q: searchParams.get('q') ?? '',
    tag: searchParams.get('tag'),
    sort,
  }
}

function buildNotesQuery(state: { q: string; tag: string | null; sort: NotesSort }): string {
  const params = new URLSearchParams()
  if (state.q.trim()) params.set('q', state.q.trim())
  if (state.tag) params.set('tag', state.tag)
  if (state.sort !== 'newest') params.set('sort', state.sort)
  const qs = params.toString()
  return qs ? `?${qs}` : ''
}

function EpisodeRow({ note, lang, query }: { note: Note; lang: Lang; query?: string }) {
  const ui = translations[lang].ui
  const cover = getNoteCover(note.cover)
  const code = formatEpisodeCode(note.id)

  return (
    <NotionLink href={noteHref(lang, note.id)} className="streaming-episode">
      <span className="streaming-episode__num">{code}</span>
      <span className="streaming-episode__thumb">
        <CoverImage cover={cover} className="streaming-episode__img" sizes="168px" />
      </span>
      <span className="streaming-episode__copy">
        <span className="streaming-episode__title">
          <HighlightedText text={note.title[lang]} query={query} />
        </span>
        <span className="streaming-episode__summary">
          <HighlightedText text={note.summary[lang]} query={query} />
        </span>
        <span className="streaming-episode__meta">
          <time dateTime={note.date}>{note.date}</time>
          <span aria-hidden>·</span>
          <span>{ui.notesReading.replace('{min}', String(note.readingMinutes))}</span>
          {note.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="streaming-episode__tag">
              {tag}
            </span>
          ))}
        </span>
      </span>
    </NotionLink>
  )
}

export function NotesPage({ lang }: { lang: Lang }) {
  const ui = translations[lang].ui
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(
    () => parseNotesParams(new URLSearchParams(searchParams.toString())).q,
  )
  const [activeTag, setActiveTag] = useState<string | null>(
    () => parseNotesParams(new URLSearchParams(searchParams.toString())).tag,
  )
  const [sort, setSort] = useState<NotesSort>(
    () => parseNotesParams(new URLSearchParams(searchParams.toString())).sort,
  )
  const deferredQuery = useDeferredValue(query)
  const inputRef = useRef<HTMLInputElement>(null)
  const tags = useMemo(() => getNoteTags(), [])
  const [nextUp, setNextUp] = useState<Note | undefined>(undefined)

  const filtered = useMemo(
    () => filterNotes({ lang, query: deferredQuery, tag: activeTag }),
    [lang, deferredQuery, activeTag],
  )
  const sorted = useMemo(() => sortNotes(filtered, sort, lang), [filtered, sort, lang])
  const hasQuery = Boolean(query.trim())
  const isFiltering = hasQuery || activeTag !== null
  const featured = !isFiltering ? getFeaturedNote(sorted) : undefined

  useEffect(() => {
    const continued = readContinue()
    if (continued?.kind === 'note') {
      const match = notes.find((note) => noteHref(lang, note.id) === continued.href)
      if (match) {
        setNextUp(getNextEpisode(match.id) ?? match)
        return
      }
    }
    setNextUp(featured ?? notes[0])
  }, [featured, lang])

  useEffect(() => {
    const qs = buildNotesQuery({ q: query, tag: activeTag, sort })
    const next = `${pathname}${qs}`
    const current = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`
    if (current !== next) {
      router.replace(next, { scroll: false })
    }
  }, [query, activeTag, sort, pathname, router, searchParams])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return
      }
      event.preventDefault()
      inputRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const sortLabel = (value: NotesSort) => {
    if (value === 'reading') return ui.notesSortReading
    if (value === 'az') return ui.notesSortAz
    return ui.notesSortNewest
  }

  const copy = {
    eyebrow: lang === 'sk' ? 'Seriál' : 'Series',
    title: ui.notes,
    subtitle:
      lang === 'sk'
        ? 'Poznámky ako epizódy — číslo, dĺžka čítania a Next up.'
        : 'Notes as episodes — number, reading time, and Next up.',
    next: lang === 'sk' ? 'Next up' : 'Next up',
    play: lang === 'sk' ? 'Prehrať' : 'Play',
    episodes: lang === 'sk' ? 'Epizódy' : 'Episodes',
  }

  const pills = [
    {
      id: 'all',
      label: ui.notesAll,
      active: activeTag === null,
      onClick: () => setActiveTag(null),
    },
    ...tags.map((tag) => ({
      id: tag,
      label: tag,
      active: activeTag === tag,
      onClick: () => setActiveTag((prev) => (prev === tag ? null : tag)),
    })),
  ]

  return (
    <div className="streaming-browse streaming-series">
      <header className="streaming-browse__header">
        <p className="streaming-browse__eyebrow">{copy.eyebrow}</p>
        <h1 className="streaming-browse__title">{copy.title}</h1>
        <p className="streaming-browse__subtitle">{copy.subtitle}</p>
        <a href="/feed.xml" className="streaming-series__rss">
          <Rss {...sx(shared.iconXs)} strokeWidth={2} />
          {ui.notesRss}
        </a>

        <section
          className="streaming-browse__search streaming-series__search-row"
          aria-label={ui.notesSearch}
        >
          <label className="streaming-browse__search-btn streaming-series__search">
            <Search className="streaming-browse__search-icon" strokeWidth={1.75} aria-hidden />
            <span className="sr-only">{ui.notesSearch}</span>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={ui.notesSearchPlaceholder}
              autoComplete="off"
              spellCheck={false}
              className="streaming-series__search-input"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="streaming-series__clear"
                aria-label={ui.notesSearchClear}
              >
                <X {...sx(shared.iconXs)} strokeWidth={2.25} />
              </button>
            ) : (
              <kbd className="streaming-browse__kbd">/</kbd>
            )}
          </label>
          <Select value={sort} onValueChange={(value) => setSort(value as NotesSort)}>
            <SelectTrigger className="notes-sort-trigger" aria-label={ui.notesSort}>
              <SelectValue placeholder={ui.notesSort} />
            </SelectTrigger>
            <SelectContent align="end" className={sx(styles.selectContent).className}>
              {SORTS.map((value) => (
                <SelectItem key={value} value={value}>
                  {sortLabel(value)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </section>

        <HubPills items={pills} className="streaming-browse__pills" />
      </header>

      <div className="streaming-browse__body">
        {nextUp && !isFiltering ? (
          <article className="streaming-nextup">
            <div className="streaming-nextup__media">
              <CoverImage
                cover={getNoteCover(nextUp.cover)}
                className="streaming-nextup__img"
                sizes={LANDSCAPE_SIZES}
                priority
              />
              <div className="streaming-featured__veil" aria-hidden />
            </div>
            <div className="streaming-nextup__copy">
              <span className="streaming-featured__badge">{copy.next}</span>
              <p className="streaming-nextup__code">{formatEpisodeCode(nextUp.id)}</p>
              <h2 className="streaming-featured__title">{nextUp.title[lang]}</h2>
              <p className="streaming-featured__desc">{nextUp.summary[lang]}</p>
              <p className="streaming-featured__tech">
                {ui.notesReading.replace('{min}', String(nextUp.readingMinutes))}
              </p>
              <NotionLink
                href={noteHref(lang, nextUp.id)}
                className="streaming-btn streaming-btn--play"
              >
                <Play {...sx(shared.iconSm)} solid aria-hidden />
                {copy.play}
              </NotionLink>
            </div>
          </article>
        ) : null}

        <section className="streaming-episodes" aria-labelledby="episodes-heading">
          <div {...sx(styles.episodesHead, 'streaming-row__head')}>
            <h2 id="episodes-heading" className="streaming-row__title">
              {copy.episodes}
            </h2>
            <p className="streaming-series__count" aria-live="polite">
              {isFiltering
                ? formatNotesCount(lang, sorted.length, 'results')
                : formatNotesCount(lang, notes.length, 'articles')}
            </p>
          </div>

          {sorted.length === 0 ? (
            <div className="streaming-browse__empty">
              <p>{ui.notesEmpty}</p>
              <p>{ui.notesEmptyHint}</p>
              {isFiltering ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setActiveTag(null)
                  }}
                  {...sx(styles.resetBtn, 'streaming-btn streaming-btn--ghost')}
                >
                  {ui.notesResetFilters}
                </button>
              ) : null}
            </div>
          ) : (
            <ol className="streaming-episodes__list">
              {sorted.map((note) => (
                <li key={note.id}>
                  <EpisodeRow note={note} lang={lang} query={deferredQuery} />
                </li>
              ))}
            </ol>
          )}
        </section>

        <div {...sx(styles.spacer)} aria-hidden />
      </div>
    </div>
  )
}
