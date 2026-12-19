import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { StreamingStage } from '@/storybook/streaming-stage'
import { ProjectsPage } from './ProjectsPage'

const pageDecorator: Decorator = (Story) => (
  <StreamingStage>
    <Story />
  </StreamingStage>
)

const meta = {
  title: 'Pages/Projects',
  component: ProjectsPage,
  parameters: { layout: 'fullscreen', pathname: '/en/projects' },
  decorators: [pageDecorator],
  args: { lang: 'en' },
  argTypes: {
    lang: { control: 'select', options: ['en', 'sk'] },
  },
} satisfies Meta<typeof ProjectsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Overview: Story = {}

export const MyProjectsList: Story = {
  args: {
    projectList: 'my-projects',
  },
}

export const Slovak: Story = {
  args: { lang: 'sk' },
  parameters: { pathname: '/sk/projects' },
}
