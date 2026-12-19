import type { Meta, StoryObj } from '@storybook/react-vite'
import { getProjectCover } from '@/data/page-covers'
import { projects } from '@/data/portfolio'
import { ContentRow } from './ContentRow'
import { MediaCard } from './MediaCard'

const meta = {
  title: 'Streaming/ContentRow',
  component: ContentRow,
  parameters: { layout: 'fullscreen', pathname: '/en' },
  args: {
    title: 'Recommended for you',
    autoPlay: false,
  },
} satisfies Meta<typeof ContentRow>

export default meta
type Story = StoryObj<typeof meta>

export const Posters: Story = {
  args: {
    children: projects.map((project) => (
      <MediaCard
        key={project.id}
        href={`/en/projects/${project.id}`}
        title={project.name}
        subtitle={project.tech}
        cover={getProjectCover(project.id)}
        projectId={project.id}
      />
    )),
  },
}
