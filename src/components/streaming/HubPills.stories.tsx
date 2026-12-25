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
      <div
        className="streaming-app streaming-home__hub"
        style={{ background: 'var(--background)', padding: '2rem 1.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HubPills>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
