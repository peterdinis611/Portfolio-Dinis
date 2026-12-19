import type { Project } from '@/data/portfolio'

export type ProjectShelf = 'desktop' | 'web' | 'live'

export function isDesktopProject(project: Project) {
  return /\bTauri\b/i.test(project.tech)
}

export function isWebProject(project: Project) {
  return /\bNext\.js\b/i.test(project.tech)
}

export function hasLiveProject(project: Project) {
  return Boolean(project.liveUrl)
}

export function projectMatchesShelf(project: Project, shelf: ProjectShelf) {
  switch (shelf) {
    case 'desktop':
      return isDesktopProject(project)
    case 'web':
      return isWebProject(project)
    case 'live':
      return hasLiveProject(project)
  }
}

export function projectGenres(project: Project) {
  return project.tech
    .split(' · ')
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export function projectPlayTarget(project: Project): {
  href: string
  kind: 'live' | 'github'
} | null {
  if (project.liveUrl) return { href: project.liveUrl, kind: 'live' }
  if (project.githubUrl) return { href: project.githubUrl, kind: 'github' }
  return null
}

export function moreLikeThis(project: Project, catalog: Project[]) {
  const sameShelf = catalog.filter((item) => {
    if (item.id === project.id) return false
    if (isDesktopProject(project) && isDesktopProject(item)) return true
    if (isWebProject(project) && isWebProject(item)) return true
    if (hasLiveProject(project) && hasLiveProject(item)) return true
    return false
  })
  const rest = catalog.filter(
    (item) => item.id !== project.id && !sameShelf.some((match) => match.id === item.id),
  )
  return [...sameShelf, ...rest]
}
