import type { Meta, StoryObj } from '@storybook/react-vite'
import { CONTINUE_STORAGE_KEY } from '@/lib/continue-browsing'
import { ContinueBar } from './ContinueBar'

const meta = {
  title: 'Streaming/ContinueBar',
  component: ContinueBar,
  parameters: { layout: 'fullscreen', pathname: '/en', keepContinue: true },
  args: { lang: 'en' },
  decorators: [
    (Story) => {
      localStorage.setItem(
        CONTINUE_STORAGE_KEY,
        JSON.stringify({
          href: '/en/notes',
          title: 'Blog',
          kind: 'page',
          progress: 0.42,
          at: Date.now(),
        }),
      )
      window.dispatchEvent(new Event('portfolio:continue'))
      return (
        <div
          className="streaming-app"
          style={{ position: 'relative', minHeight: 240, background: 'var(--background)' }}
        >
          <Story />
        </div>
      )
    },
  ],
} satisfies Meta<typeof ContinueBar>

export default meta
type Story = StoryObj<typeof meta>

export const ResumeBlog: Story = {}

export const Slovak: Story = {
  args: { lang: 'sk' },
}
