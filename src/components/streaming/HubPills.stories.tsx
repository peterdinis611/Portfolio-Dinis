import type { Meta, StoryObj } from '@storybook/react-vite'
import { HubPills } from './HubPills'

const meta = {
  title: 'Streaming/HubPills',
  component: HubPills,
  parameters: { layout: 'fullscreen', pathname: '/en' },
  args: {
    items: [
      { id: 'for-you', label: 'For You', href: '/en', active: true },
      { id: 'projects', label: 'Projects', href: '/en/projects' },
      { id: 'tech', label: 'Tech', href: '/en/tech' },
      { id: 'notes', label: 'Blog', href: '/en/notes' },
      { id: 'contact', label: 'Contact', href: '/en/contact' },
    ],
  },
  decorators: [
    (Story) => (
      <div className="streaming-app streaming-home__hub bg-background px-6 py-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HubPills>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
