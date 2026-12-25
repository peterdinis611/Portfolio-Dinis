import type { Meta, StoryObj } from '@storybook/react-vite'
import { getProjectCover } from '@/data/page-covers'
import { projects } from '@/data/portfolio'
import { MediaCard } from './MediaCard'

const project = projects[0]!

const meta = {
  title: 'Streaming/MediaCard',
  component: MediaCard,
  parameters: { layout: 'centered', pathname: '/en' },
  args: {
    href: '/en/projects/scribe-notes',
    title: project.name,
    subtitle: project.tech,
    description: 'macOS desktop writing app — TipTap editor, tree notes, local SQLite.',
    cover: getProjectCover(project.id),
    projectId: project.id,
    variant: 'poster',
    lang: 'en',
    githubUrl: project.githubUrl,
  },
} satisfies Meta<typeof MediaCard>

export default meta
type Story = StoryObj<typeof meta>

export const Poster: Story = {}

export const Landscape: Story = {
  args: { variant: 'landscape', badge: 'New' },
}

export const Shelf: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', padding: '1rem' }}>
      {projects.map((item) => (
        <MediaCard
          key={item.id}
          href={`/en/projects/${item.id}`}
          title={item.name}
          subtitle={item.tech}
          cover={getProjectCover(item.id)}
          projectId={item.id}
          liveUrl={item.liveUrl}
          githubUrl={item.githubUrl}
        />
      ))}
    </div>
  ),
}
