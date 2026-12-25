import type { Meta, StoryObj } from '@storybook/react-vite'
import { CollectionTiles } from './CollectionTiles'

const meta = {
  title: 'Streaming/CollectionTiles',
  component: CollectionTiles,
  parameters: { layout: 'fullscreen', pathname: '/en' },
  args: { lang: 'en' },
  decorators: [
    (Story) => (
      <div className="streaming-app" style={{ background: 'var(--background)', padding: '1.5rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CollectionTiles>

export default meta
type Story = StoryObj<typeof meta>

export const English: Story = {}

export const Slovak: Story = {
  args: { lang: 'sk' },
}
