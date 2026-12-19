import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { projects } from '@/data/portfolio'
import { StreamingStage } from '@/storybook/streaming-stage'
import { ProjectDetailPage } from './ProjectDetailPage'

const pageDecorator: Decorator = (Story) => (
  <StreamingStage>
    <Story />
  </StreamingStage>
)

const meta = {
  title: 'Pages/ProjectDetail',
  component: ProjectDetailPage,
  parameters: { layout: 'fullscreen', pathname: '/en/projects/boom-scope' },
  decorators: [pageDecorator],
  args: {
    lang: 'en',
    projectId: 'boom-scope',
  },
  argTypes: {
    lang: { control: 'select', options: ['en', 'sk'] },
    projectId: {
      control: 'select',
      options: projects.map((project) => project.id),
    },
  },
} satisfies Meta<typeof ProjectDetailPage>

export default meta
type Story = StoryObj<typeof meta>

export const BoomScope: Story = {}

export const ScribeNotes: Story = {
  args: { projectId: 'scribe-notes' },
}

export const PulseApiClient: Story = {
  args: { projectId: 'pulse-apiclient' },
}

export const SpstKniznica: Story = {
  args: { projectId: 'spst-kniznica' },
}

export const Slovak: Story = {
  args: { lang: 'sk', projectId: 'boom-scope' },
}

export const NotFound: Story = {
  args: { projectId: 'missing-project' },
}
