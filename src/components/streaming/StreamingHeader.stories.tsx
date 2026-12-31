import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { StreamingHeader } from './StreamingHeader'

const meta = {
  title: 'Shell/StreamingHeader',
  component: StreamingHeader,
  parameters: { layout: 'fullscreen', pathname: '/en' },
  args: {
    locale: 'en',
    menuOpen: false,
    onMenuOpenChange: fn(),
    onOpenSearch: fn(),
  },
  decorators: [
    (Story) => (
      <div
        className="streaming-app"
        style={{ minHeight: '100dvh', background: 'var(--background)' }}
      >
        <Story />
        <main id="main-content" className="streaming-stage" style={{ minHeight: '100dvh' }} />
      </div>
    ),
  ],
} satisfies Meta<typeof StreamingHeader>

export default meta
type Story = StoryObj<typeof meta>

export const About: Story = {}

export const Projects: Story = {
  parameters: { pathname: '/en/projects' },
}

export const Slovak: Story = {
  args: { locale: 'sk' },
  parameters: { pathname: '/sk' },
}
