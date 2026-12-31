import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { StreamingSidebar } from './StreamingSidebar'

const meta = {
  title: 'Shell/StreamingSidebar',
  component: StreamingSidebar,
  parameters: { layout: 'fullscreen', pathname: '/en' },
  args: {
    locale: 'en',
    open: true,
    onOpenChange: fn(),
    onOpenSearch: fn(),
  },
  decorators: [
    (Story) => (
      <div
        className="streaming-app"
        style={{ display: 'flex', height: '100dvh', background: 'var(--background)' }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof StreamingSidebar>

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
