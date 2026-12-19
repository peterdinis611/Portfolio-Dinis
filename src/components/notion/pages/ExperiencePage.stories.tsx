import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { StreamingStage } from '@/storybook/streaming-stage'
import { ExperiencePage } from './ExperiencePage'

const pageDecorator: Decorator = (Story) => (
  <StreamingStage>
    <Story />
  </StreamingStage>
)

const meta = {
  title: 'Pages/Experience',
  component: ExperiencePage,
  parameters: { layout: 'fullscreen', pathname: '/en/experience' },
  decorators: [pageDecorator],
  args: { lang: 'en' },
  argTypes: {
    lang: { control: 'select', options: ['en', 'sk'] },
  },
} satisfies Meta<typeof ExperiencePage>

export default meta
type Story = StoryObj<typeof meta>

export const English: Story = {}

export const Slovak: Story = {
  args: { lang: 'sk' },
  parameters: { pathname: '/sk/experience' },
}
