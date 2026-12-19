import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { StreamingStage } from '@/storybook/streaming-stage'
import { NotFoundPage } from './NotFoundPage'

const pageDecorator: Decorator = (Story) => (
  <StreamingStage>
    <Story />
  </StreamingStage>
)

const meta = {
  title: 'Pages/NotFound',
  component: NotFoundPage,
  parameters: { layout: 'fullscreen', pathname: '/en/missing' },
  decorators: [pageDecorator],
  args: {
    lang: 'en',
    attemptedPath: 'projects/legacy-udzs',
  },
  argTypes: {
    lang: { control: 'select', options: ['en', 'sk'] },
  },
} satisfies Meta<typeof NotFoundPage>

export default meta
type Story = StoryObj<typeof meta>

export const WithPath: Story = {}

export const WithoutPath: Story = {
  args: { attemptedPath: undefined },
}

export const Slovak: Story = {
  args: { lang: 'sk' },
  parameters: { pathname: '/sk/missing' },
}
