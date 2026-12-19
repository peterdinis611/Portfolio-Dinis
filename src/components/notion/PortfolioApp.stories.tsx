import type { Meta, StoryObj } from '@storybook/react-vite'
import { routeToPath } from '@/lib/portfolio-route'
import { PortfolioStoryApp } from '@/storybook/portfolio-story-app'

const meta = {
  title: 'Shell/PortfolioApp',
  parameters: {
    layout: 'fullscreen',
    pathname: '/en',
  },
  render: () => <PortfolioStoryApp />,
} satisfies Meta

export default meta
type Story = StoryObj

export const About: Story = {}

export const Tech: Story = {
  parameters: { pathname: routeToPath('en', { page: 'tech' }) },
}

export const Experience: Story = {
  parameters: { pathname: routeToPath('en', { page: 'experience' }) },
}

export const Projects: Story = {
  parameters: { pathname: routeToPath('en', { page: 'projects' }) },
}

export const ProjectDetail: Story = {
  parameters: { pathname: routeToPath('en', { page: 'projects', projectId: 'boom-scope' }) },
}

export const Notes: Story = {
  parameters: { pathname: routeToPath('en', { page: 'notes' }) },
}

export const NoteDetail: Story = {
  parameters: { pathname: routeToPath('en', { page: 'notes', noteId: 'design-systems' }) },
}

export const Cv: Story = {
  parameters: { pathname: routeToPath('en', { page: 'cv' }) },
}

export const Contact: Story = {
  parameters: { pathname: routeToPath('en', { page: 'contact' }) },
}

export const SlovakDark: Story = {
  parameters: { pathname: '/sk' },
}
