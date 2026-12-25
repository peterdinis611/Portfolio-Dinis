import type { Meta, StoryObj } from '@storybook/react-vite'
import { getProjectCover, pageCoverImages } from '@/data/page-covers'
import { projects } from '@/data/portfolio'
import { HeroCarousel } from './HeroCarousel'

const slides = [
  {
    id: 'me',
    title: 'Peter Dinis',
    description:
      'Medior Full-Stack Developer — turning unclear requirements into reliable products.',
    ctaLabel: 'Play',
    ctaHref: '/en/projects/scribe-notes',
    moreInfoHref: '/en/projects/scribe-notes',
    moreInfoLabel: 'More Info',
    cover: pageCoverImages.about,
    badge: 'LIVE',
    meta: 'Medior Full-Stack Developer · Prague',
  },
  ...projects.slice(0, 3).map((project) => ({
    id: project.id,
    title: project.name,
    description: project.tech,
    ctaLabel: 'Play',
    ctaHref: `/en/projects/${project.id}`,
    moreInfoHref: `/en/projects/${project.id}`,
    moreInfoLabel: 'More Info',
    cover: getProjectCover(project.id) ?? pageCoverImages.projects,
    badge: 'New',
    meta: project.tech.split(' · ').slice(0, 3).join(' · '),
  })),
]

const meta = {
  title: 'Streaming/HeroCarousel',
  component: HeroCarousel,
  parameters: { layout: 'fullscreen', pathname: '/en' },
  args: {
    slides,
    eyebrow: 'Recommended for you',
  },
  decorators: [
    (Story) => (
      <div className="streaming-app" style={{ minHeight: '100dvh', background: 'var(--background)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HeroCarousel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
