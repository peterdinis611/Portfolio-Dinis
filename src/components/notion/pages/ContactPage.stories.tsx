import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { StreamingStage } from '@/storybook/streaming-stage'
import { ContactPage } from './ContactPage'

const pageDecorator: Decorator = (Story) => (
  <StreamingStage>
    <Story />
  </StreamingStage>
)

const meta = {
  title: 'Pages/Contact',
  component: ContactPage,
  parameters: { layout: 'fullscreen', pathname: '/en/contact' },
  decorators: [pageDecorator],
  args: { lang: 'en' },
  argTypes: {
    lang: { control: 'select', options: ['en', 'sk'] },
  },
} satisfies Meta<typeof ContactPage>

export default meta
type Story = StoryObj<typeof meta>

export const English: Story = {}

export const Slovak: Story = {
  args: { lang: 'sk' },
  parameters: { pathname: '/sk/contact' },
}
