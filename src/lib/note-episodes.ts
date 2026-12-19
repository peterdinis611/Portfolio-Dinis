import { type Note, notes } from '@/data/notes'

const chronological: Note[] = [...notes].sort((a, b) =>
  a.date < b.date ? -1 : a.date > b.date ? 1 : a.id.localeCompare(b.id),
)

export function getNoteEpisodeNumber(noteId: string): number {
  const index = chronological.findIndex((note) => note.id === noteId)
  return index < 0 ? 0 : index + 1
}

export function formatEpisodeCode(noteId: string) {
  const n = getNoteEpisodeNumber(noteId)
  return n > 0 ? `E${String(n).padStart(2, '0')}` : ''
}

export function getNextEpisode(noteId: string): Note | undefined {
  const index = chronological.findIndex((note) => note.id === noteId)
  if (index < 0) return undefined
  return chronological[index + 1]
}

export function getChronologicalNotes() {
  return chronological
}
