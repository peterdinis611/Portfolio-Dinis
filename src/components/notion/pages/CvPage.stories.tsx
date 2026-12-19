import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { StreamingStage } from '@/storybook/streaming-stage'
import { CvPage } from './CvPage'

const pageDecorator: Decorator = (Story) => (
  <StreamingStage>
    <Story />
  </StreamingStage>
)

const meta = {
  title: 'Pages/CV',
  component: CvPage,
  parameters: { layout: 'fullscreen', pathname: '/en/cv' },
  decorators: [pageDecorator],
  args: { lang: 'en' },
  argTypes: {
    lang: { control: 'select', options: ['en', 'sk'] },
  },
} satisfies Meta<typeof CvPage>

export default meta
type Story = StoryObj<typeof meta>

export const English: Story = {}

export const Slovak: Story = {
  args: { lang: 'sk' },
  parameters: { pathname: '/sk/cv' },
}
